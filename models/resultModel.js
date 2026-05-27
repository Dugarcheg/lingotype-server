const mongoose = require('mongoose');

const resultSchema = mongoose.Schema(
  {
    // Связь с пользователем, который проходил тест
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User'
    },
    // Связь с главой, которую он печатал
    chapter: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Chapter'
    },
    // Скорость печати (Words Per Minute)
    wpm: {
      type: Number,
      required: true
    },
    // Точность в процентах
    accuracy: {
      type: Number,
      required: true
    }
  },
  {
    // Автоматически добавит поля createdAt и updatedAt (время прохождения)
    timestamps: true 
  }
);

module.exports = mongoose.model('Result', resultSchema);