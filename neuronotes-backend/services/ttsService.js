const fs = require('fs');
const tmp = require('tmp');
const gTTS = require('gtts');
const { Readable } = require('stream');

const textToSpeechBuffer = async (text, lang = 'en') => {
  return new Promise((resolve, reject) => {
    const tmpFile = tmp.fileSync({ postfix: '.mp3' });
    const gtts = new gTTS(text, lang);

    gtts.save(tmpFile.name, (err) => {
      if (err) {
        reject(err);
      } else {
        const audioBuffer = fs.readFileSync(tmpFile.name);
        tmpFile.removeCallback(); // Clean up
        resolve(audioBuffer);
      }
    });
  });
};

module.exports = {
  textToSpeechBuffer,
};
