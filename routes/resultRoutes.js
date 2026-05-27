const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { addResult, getMyResults, getLeaderboard } = require('../controllers/resultController');

// Все роуты защищены, так как анонимы не могут сохранять статистику
router.route('/leaderboard')
    .get(getLeaderboard);

router.route('/')
  .post(protect, addResult);

router.route('/my')
  .get(protect, getMyResults);

module.exports = router;