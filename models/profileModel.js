const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  // Вот она - связь One-to-One!
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User', // Ссылается на модель User
    unique: true // Гарантирует, что у одного юзера может быть только ОДИН профиль
  },
  bio: {
    type: String,
    default: 'Literature enthusiast and fast typist.',
  },
  avatarUrl: {
    type: String,
    default: 'default-avatar.png',
  },
  totalChaptersCompleted: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Profile', profileSchema);