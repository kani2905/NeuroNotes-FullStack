const ytdl = require('ytdl-core');
const fs = require('fs');
const tmp = require('tmp');

const downloadYouTubeAudio = async (youtubeUrl) => {
  return new Promise((resolve, reject) => {
    const tmpFile = tmp.fileSync({ postfix: '.mp3' });
    const output = fs.createWriteStream(tmpFile.name);

    ytdl(youtubeUrl, { filter: 'audioonly', quality: 'highestaudio' })
      .pipe(output)
      .on('finish', () => resolve(tmpFile.name))
      .on('error', (err) => reject(err));
  });
};

module.exports = { downloadYouTubeAudio };
