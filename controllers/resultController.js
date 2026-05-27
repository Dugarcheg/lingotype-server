const Result = require('../models/resultModel');

// @desc    Сохранить новый результат тренировки
// @route   POST /api/results
// @access  Private (нужен токен)
const addResult = async (req, res) => {
  try {
    const { chapterId, wpm, accuracy } = req.body;

    // req.user подставится автоматически из нашего middleware 'protect'
    const result = await Result.create({
      user: req.user._id,
      chapter: chapterId,
      wpm,
      accuracy
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Получить все результаты текущего пользователя
// @route   GET /api/results/my
// @access  Private (нужен токен)
const getMyResults = async (req, res) => {
  try {
    // Ищем результаты конкретного юзера и подтягиваем (populate) информацию о главе и книге
    const results = await Result.find({ user: req.user._id })
      .populate({
        path: 'chapter',
        select: 'chapterNumber chapterTitle',
        populate: {
          path: 'sourceText',
          select: 'title'
        }
      })
      .sort({ createdAt: -1 }); // Сначала новые результаты

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getLeaderboard = async (req, res) => {
  try {
    const topResults = await Result.find()
      .populate('user', 'username') // Достаем имя пользователя
      .populate({
        path: 'chapter',
        select: 'chapterNumber',
        populate: {
          path: 'sourceText',
          select: 'title'
        }
      })
      .sort({ wpm: -1 }) // Сортируем по WPM по убыванию (от большего к меньшему)
      .limit(10); // Берем только 10 лучших

    res.json(topResults);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addResult,
  getMyResults,
  getLeaderboard
};