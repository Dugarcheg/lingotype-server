const express = require('express');
const router = express.Router();
// Укажи правильное имя файла твоей модели, если оно отличается
const Achievement = require('../models/achievementModel.js'); 

// GET /api/achievements
router.get('/', async (req, res) => {
  try {
    let achievements = await Achievement.find();

    // Авто-сид: если база пустая, создаем дефолтные достижения
    if (achievements.length === 0) {
      const defaultAchievements = [
        { name: "Beginner", description: "Make your first steps", requirement: "Reach 20 WPM", iconUrl: "🐢" },
        { name: "Steady Fingers", description: "Getting the hang of it", requirement: "Reach 40 WPM", iconUrl: "🚶" },
        { name: "Fast Pacer", description: "Moving fast!", requirement: "Reach 60 WPM", iconUrl: "🏃" },
        { name: "Keyboard Ninja", description: "Incredible speed", requirement: "Reach 80 WPM", iconUrl: "🥷" },
        { name: "Typing God", description: "Absolute mastery", requirement: "Reach 100 WPM", iconUrl: "🔥" }
      ];
      await Achievement.insertMany(defaultAchievements);
      achievements = await Achievement.find();
    }

    res.json(achievements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching achievements' });
  }
});

module.exports = router;