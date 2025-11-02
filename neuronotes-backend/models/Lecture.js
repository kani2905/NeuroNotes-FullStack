const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  videoUrl: String,
  publicId: String,
  originalFilename: String,
  transcript: String,
  summary: String,
  translations: {
    type: Map,
    of: String,
    default: {},
  },
  quizzes: {
  type: [Object],
  default: [],
},
sharedWith: [
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    permission: { type: String, enum: ['view', 'comment', 'edit'], default: 'view' },
  }
],
tableOfContents: [
  {
    title: String,
    timestamp: String,
  }
],
flashcards: [
  {
    question: String,
    answer: String,
  },
],

}, { timestamps: true });


module.exports = mongoose.model('Lecture', lectureSchema);
