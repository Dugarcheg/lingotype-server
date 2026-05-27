const mongoose = require('mongoose');

const sourceTextSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  difficultyLevel: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  coverImage: {
    type: String, // Ссылка на картинку (URL)
    default: 'default-cover.jpg',
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SourceText', sourceTextSchema);