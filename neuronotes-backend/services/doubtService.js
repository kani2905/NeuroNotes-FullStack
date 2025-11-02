const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const clarifyDoubt = async (question, transcript, summary) => {
  const prompt = `
You are a smart tutor. A student has watched a lecture and read the summary.

Lecture Transcript:
"""${transcript.slice(0, 3000)}"""

Lecture Summary:
"""${summary || 'N/A'}"""

Now, answer the student's question below with clear explanation:

Student's Question:
"${question}"
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [
      { role: 'system', content: 'You are an expert teacher helping students understand lectures.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.6,
  });

  return response.choices[0].message.content;
};

module.exports = { clarifyDoubt };
