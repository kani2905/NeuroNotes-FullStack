const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');

const {
  uploadLecture,
  summarizeLecture,
  translateLecture,
  generateQuiz,
  clarifyLectureDoubt,
  exportLectureAsPDF,
  generateFlashcardsFromLecture,
  parseTOC,
  generateLectureAudio,


} = require('../controllers/lectureController');

// 🧠 Upload lecture video
router.post('/upload', protect, upload.single('video'), uploadLecture);

// 📝 Generate AI Notes
router.post('/:id/summarize', protect, summarizeLecture);

// 🌍 Translate Notes
router.post('/:id/translate', protect, translateLecture);

// ❓ Generate Quiz
router.post('/:id/quiz', protect, generateQuiz);

// 🤖 Clarify Doubt
router.post('/:id/doubt', protect, clarifyLectureDoubt);

// 📄 Export Notes as PDF
router.post('/:id/export', protect, exportLectureAsPDF);

// 🃏 Generate Flashcards
router.post('/flashcards/:id', protect, generateFlashcardsFromLecture);

router.post('/:id/audio', protect, generateLectureAudio);


module.exports = router;
