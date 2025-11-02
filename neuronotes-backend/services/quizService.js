const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateQuizFromSummary = async (summary) => {
  const prompt = `
From the lecture summary below, generate:
- 3 Multiple Choice Questions (with 4 options & answer)
- 2 Fill-in-the-Blank questions (with answer)
- 2 True/False questions (with answer)

Format the response as a JSON array of objects like:
[
  {
    "type": "mcq",
    "question": "....",
    "options": ["A", "B", "C", "D"],
    "answer": "B"
  },
  {
    "type": "fillup",
    "question": "....",
    "answer": "...."
  },
  {
    "type": "truefalse",
    "question": "....",
    "answer": "True"
  }
]

Lecture Summary:
"""${summary}"""
`;

  const chatResponse = await openai.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [
      { role: 'system', content: 'You are an AI quiz generator.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
  });

  const quizJson = chatResponse.choices[0].message.content;

  try {
    return JSON.parse(quizJson);
  } catch (error) {
    console.error("Error parsing quiz JSON:", error.message);
    return [];
  }
};

module.exports = { generateQuizFromSummary };
