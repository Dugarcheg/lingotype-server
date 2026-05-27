const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  // Связь One-to-Many: Глава принадлежит конкретному Тексту (Книге)
  sourceText: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'SourceText',
  },
  chapterNumber: {
    type: Number,
    required: true,
  },
  chapterTitle: {
    type: String,
  },
  textContent: {
    type: String,
    required: true, // Это сам текст, который юзер будет печатать
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Chapter', chapterSchema);