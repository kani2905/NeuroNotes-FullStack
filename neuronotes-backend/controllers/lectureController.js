const fs = require('fs');
const tmp = require('tmp');
const axios = require('axios');
const cloudinary = require('../config/cloudinary');
const openai = require('../config/openai');
const Lecture = require('../models/Lecture');
const User = require('../models/User');
const { summarizeTranscript } = require('../services/summarizationService');
const { translateText, translateToThanglish } = require('../services/translationService');
const { generateQuizFromSummary } = require('../services/quizService');
const { clarifyDoubt } = require('../services/doubtService');
const { generateNotePDF } = require('../services/pdfService');
const transcribeAudio = require('../services/transcriptionService');
const { downloadYouTubeAudio } = require('../services/youtubeService');
const { generateFlashcards } = require('../services/flashcardService');
const { textToSpeech } = require('../services/textToSpeechService');
const path = require('path');
const { textToSpeechBuffer } = require('../services/ttsService');

// ------------------ Parse Table of Contents ------------------
const parseTOC = (summaryText) => {
  const toc = [];

  const lines = summaryText.split('\n');
  for (let line of lines) {
    const match = line.match(/(\d{1,2}:\d{2}(?::\d{2})?)\s*-\s*(.+)/); // e.g. 00:12 - Topic
    if (match) {
      const [, timestamp, title] = match;
      toc.push({ timestamp, title: title.trim() });
    }
  }

  return toc;
};

// ------------------ Upload Lecture (File or YouTube) ------------------
const uploadLecture = async (req, res) => {
  try {
    let transcript = '';
    let videoUrl = '';
    let publicId = '';
    let filename = '';

    if (req.body.youtubeUrl) {
      const audioPath = await downloadYouTubeAudio(req.body.youtubeUrl);
      transcript = await transcribeAudio(audioPath);
      fs.unlinkSync(audioPath);
      videoUrl = req.body.youtubeUrl;
      filename = `YouTube Lecture - ${new Date().toISOString()}`;
    } else if (req.file) {
      const buffer = req.file.buffer;
      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            resource_type: 'video',
            folder: 'neuronotes/lectures',
            upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET,
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        ).end(buffer);
      });

      videoUrl = uploadResult.secure_url;
      publicId = uploadResult.public_id;
      filename = req.file.originalname;
      transcript = await transcribeAudio(videoUrl);
    } else {
      return res.status(400).json({ message: 'No file or YouTube URL provided' });
    }

    // 🧠 Generate summary and TOC
    const gptRes = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: `You're an AI note assistant. Summarize the lecture and also generate a table of contents like:\n00:00 - Intro\n00:04 - Topic A`
        },
        {
          role: 'user',
          content: transcript,
        },
      ],
      temperature: 0.5,
    });

    const summary = gptRes.choices[0].message.content;
    const toc = parseTOC(summary);

    const newLecture = await Lecture.create({
      user: req.user._id,
      videoUrl,
      publicId,
      originalFilename: filename,
      transcript,
      summary,
      tableOfContents: toc,
    });

    res.status(201).json({
      message: 'Lecture uploaded and processed',
      lecture: {
        id: newLecture._id,
        summary,
        toc,
      }
    });
  } catch (err) {
    console.error('Upload Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ------------------ Summarize Lecture (Manual) ------------------
const summarizeLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.transcript) {
      return res.status(404).json({ message: 'Lecture or transcript not found' });
    }

    const summary = await summarizeTranscript(lecture.transcript);
    lecture.summary = summary;
    lecture.tableOfContents = parseTOC(summary);
    await lecture.save();

    res.status(200).json({ message: 'Summary generated', summary });
  } catch (err) {
    console.error('Summarization Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ------------------ Translate Lecture ------------------
const translateLecture = async (req, res) => {
  const { lang } = req.body;

  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.summary) {
      return res.status(404).json({ message: 'Lecture or summary not found' });
    }

    if (lecture.translations && lecture.translations.get(lang)) {
      return res.status(200).json({ message: 'Already translated', translation: lecture.translations.get(lang) });
    }

    let translated;
    if (lang === 'thanglish') {
      translated = await translateToThanglish(lecture.summary);
    } else {
      translated = await translateText(lecture.summary, lang);
    }

    lecture.translations.set(lang, translated);
    await lecture.save();

    res.status(200).json({ message: 'Translated', translation: translated });
  } catch (err) {
    console.error('Translation Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ------------------ Generate Quiz ------------------
const generateQuiz = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.summary) {
      return res.status(404).json({ message: 'Lecture or summary not found' });
    }

    const quiz = await generateQuizFromSummary(lecture.summary);
    lecture.quizzes = quiz;
    await lecture.save();

    const user = await User.findById(req.user._id);
    if (user) {
      user.analytics.quizAttempts += 1;
      user.analytics.lastActive = new Date();
      await user.save();
    }

    res.status(200).json({ message: 'Quiz generated', quiz });
  } catch (err) {
    console.error('Quiz Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ------------------ Clarify Doubt ------------------
const clarifyLectureDoubt = async (req, res) => {
  const { question } = req.body;

  if (!question) return res.status(400).json({ message: 'Question is required' });

  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.transcript) {
      return res.status(404).json({ message: 'Lecture or transcript not found' });
    }

    const answer = await clarifyDoubt(question, lecture.transcript, lecture.summary);

    const user = await User.findById(req.user._id);
    if (user) {
      user.analytics.doubtsAsked += 1;
      user.analytics.lastActive = new Date();
      await user.save();
    }

    res.status(200).json({ answer });
  } catch (err) {
    console.error('Doubt Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ------------------ Export PDF ------------------
const exportLectureAsPDF = async (req, res) => {
  const { lang } = req.body;

  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: 'Lecture not found' });

    let title = lecture.originalFilename || 'NeuroNotes Lecture';
    let content = lecture.summary;

    if (lang && lang !== 'en') {
      if (!lecture.translations || !lecture.translations.get(lang)) {
        return res.status(400).json({ message: 'Translation not found' });
      }
      content = lecture.translations.get(lang);
      title += ` (${lang})`;
    }

    const pdfBuffer = await generateNotePDF(title, content);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${title}.pdf"`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error('PDF Export Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
// ------------------ Generate Flashcards ------------------
const generateFlashcardsFromLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.summary) {
      return res.status(404).json({ message: 'Lecture or summary not found' });
    }

    const flashcards = await generateFlashcards(lecture.summary);
    lecture.flashcards = flashcards;
    await lecture.save();

    res.status(200).json({ message: 'Flashcards generated', flashcards });
  } catch (err) {
    console.error('Flashcard Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
// ------------------ Text to Speech ------------------
const generateLectureAudio = async (req, res) => {
  const { lang } = req.body;

  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture || !lecture.summary) {
      return res.status(404).json({ message: 'Lecture or summary not found' });
    }

    let text = lecture.summary;
    if (lang && lang !== 'en') {
      const translation = lecture.translations?.get(lang);
      if (!translation) {
        return res.status(400).json({ message: 'Translation not available for this language' });
      }
      text = translation;
    }

    const audioPath = await textToSpeech(text, lang || 'en');
    res.sendFile(path.resolve(audioPath));
  } catch (err) {
    console.error('Text-to-Speech Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


module.exports = {
  uploadLecture,
  summarizeLecture,
  translateLecture,
  generateQuiz,
  clarifyLectureDoubt,
  exportLectureAsPDF,
  generateFlashcardsFromLecture,
    generateLectureAudio,
};
