const OpenAI = require('openai');
const translate = require('@vitalets/google-translate-api');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 🌐 Standard translation using Google Translate
const translateText = async (text, targetLang) => {
  const result = await translate(text, { to: targetLang });
  return result.text;
};

// 🔡 Thanglish translator using GPT-4
const translateToThanglish = async (text) => {
  const prompt = `
Convert the following English summary into Tamil using English letters (Thanglish).
Keep it student-friendly and easy to understand.

Text:
"""${text}"""
`;

  const chatResponse = await openai.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [
      { role: "system", content: "You translate text into Thanglish (Tamil using English letters)." },
      { role: "user", content: prompt }
    ],
    temperature: 0.5,
  });

  return chatResponse.choices[0].message.content;
};

module.exports = {
  translateText,
  translateToThanglish,
};
