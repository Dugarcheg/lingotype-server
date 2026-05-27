const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');
const { protect } = require('../middleware/authMiddleware'); // Убедись, что путь к middleware правильный

// GET /api/profiles/my - Получить профиль текущего пользователя
router.get('/my', protect, async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user._id });
    
    // Если профиля еще нет (пользователь старый), создаем его на лету
    if (!profile) {
      profile = await Profile.create({ user: req.user._id });
    }
    
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
});

// PUT /api/profiles/my - Обновить профиль
router.put('/my', protect, async (req, res) => {
  try {
    const { bio, avatarUrl } = req.body;
    let profile = await Profile.findOne({ user: req.user._id });

    if (profile) {
      profile.bio = bio !== undefined ? bio : profile.bio;
      profile.avatarUrl = avatarUrl !== undefined ? avatarUrl : profile.avatarUrl;
      await profile.save();
    } else {
      profile = await Profile.create({ user: req.user._id, bio, avatarUrl });
    }

    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

module.exports = router;