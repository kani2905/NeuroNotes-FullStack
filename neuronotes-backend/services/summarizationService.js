const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const summarizeTranscript = async (transcript) => {
  const prompt = `
You are an AI Lecture Note Assistant.
Given the following transcript, generate:
1. A clear title.
2. A summary paragraph.
3. 5-7 bullet points of the main topics.
4. A list of key concepts or keywords.

Transcript:
"""${transcript}"""
`;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You summarize and structure lecture transcripts for students." },
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
    max_tokens: 600,
  });

  return response.choices[0].message.content;
};

module.exports = { summarizeTranscript };