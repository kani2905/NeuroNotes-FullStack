const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "student" },
  analytics: {
  studyTime: { type: Number, default: 0 }, // in minutes
  quizAttempts: { type: Number, default: 0 },
  correctAnswers: { type: Number, default: 0 },
  doubtsAsked: { type: Number, default: 0 },
  notesViewed: { type: Number, default: 0 },
  lastActive: { type: Date },
  streak: { type: Number, default: 0 },
},
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
