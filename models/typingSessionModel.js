const mongoose = require('mongoose');

const typingSessionSchema = new mongoose.Schema({
  // Кто печатал?
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  // Что печатал?
  chapter: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Chapter',
  },
  // Результаты (Собственно, ради чего весь проект)
  wpm: {
    type: Number,
    required: true,
  },
  accuracy: {
    type: Number,
    required: true,
  },
  durationSeconds: {
    type: Number,
    required: true,
  }
}, {
  timestamps: true // Дата прохождения (createdAt) добавится автоматически
});

module.exports = mongoose.model('TypingSession', typingSessionSchema);