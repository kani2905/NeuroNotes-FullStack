const axios = require('axios');

const transcribeWithWhisper = async (fileUrl) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/audio/transcriptions',
      {
        file: fileUrl,
        model: 'whisper-1',
        response_format: 'text'
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data;
  } catch (err) {
    console.error('Whisper Transcription Error:', err.response?.data || err.message);
    throw err;
  }
};

module.exports = { transcribeWithWhisper };
