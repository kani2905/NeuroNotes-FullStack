// services/flashcardService.js
const openai = require('../config/openai');

const generateFlashcards = async (summaryText) => {
  const prompt = `
You're an expert tutor. From the text below, generate concise Q&A-style flashcards. Each flashcard should include a question and a short answer.

TEXT:
${summaryText}

Format:
[
  {
    "question": "What is ...?",
    "answer": "..."
  },
  ...
]
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [
      { role: "system", content: "You are a helpful flashcard generator." },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
  });

  const jsonStr = response.choices[0].message.content.trim();

  try {
    return JSON.parse(jsonStr);
  } catch (err) {
    console.error("Flashcard JSON Parse Error:", err.message);
    return [];
  }
};

module.exports = { generateFlashcards };
