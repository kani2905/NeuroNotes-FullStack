const gTTS = require('gtts');
const fs = require('fs');
const path = require('path');

const textToSpeech = async (text, lang = 'en') => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, '..', 'temp', `audio_${Date.now()}.mp3`);
    const speech = new gTTS(text, lang);

    speech.save(filePath, (err) => {
      if (err) return reject(err);
      resolve(filePath);
    });
  });
};

module.exports = { textToSpeech };
