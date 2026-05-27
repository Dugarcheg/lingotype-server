const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirement: {
    type: String, // Например, "Достигни 80 WPM"
  },
  iconUrl: {
    type: String,
  }
});

module.exports = mongoose.model('Achievement', achievementSchema);