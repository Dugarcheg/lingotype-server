const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { 
  getSourceTexts, 
  createSourceText, 
  getChaptersByText, 
  createChapter,
  updateSourceText,
  deleteSourceText,
  updateChapter, // <-- Добавили
  deleteChapter  // <-- Добавили
} = require('../controllers/textController');

// Маршруты для самих книг (/api/texts)
// GET доступен всем, POST только админам (сначала protect, потом admin)
router.route('/')
  .get(getSourceTexts)
  .post(protect, admin, createSourceText);

// Маршруты для глав конкретной книги (/api/texts/:textId/chapters)
router.route('/:textId/chapters')
  .get(getChaptersByText)
  .post(protect, admin, createChapter);

// Маршруты для управления конкретной книгой по её ID (/api/texts/:id)
router.route('/:id')
  .put(protect, admin, updateSourceText)
  .delete(protect, admin, deleteSourceText);

router.route('/chapters/:id')
  .put(protect, admin, updateChapter)
  .delete(protect, admin, deleteChapter);

module.exports = router;