const multer = require('multer');
const path = require('path');

// Memory storage for in-buffer upload
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname);
  if (ext !== '.mp4' && ext !== '.mov' && ext !== '.mkv') {
    return cb(new Error('Only video files allowed (.mp4, .mov, .mkv)'), false);
  }
  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
  fileFilter,
});

module.exports = upload;
