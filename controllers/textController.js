const SourceText = require('../models/sourceTextModel');
const Chapter = require('../models/chapterModel');
const Result = require('../models/resultModel'); // Путь к файлу, который ты скинул
// @desc    Получить список всех книг
// @route   GET /api/texts
// @access  Public (или Private, если хотим пускать только авторизованных)
const getSourceTexts = async (req, res) => {
  try {
    const texts = await SourceText.find();
    res.json(texts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Создать новую книгу (SourceText)
// @route   POST /api/texts
// @access  Private/Admin
const createSourceText = async (req, res) => {
  try {
    const { title, author, description, difficultyLevel, coverImage } = req.body;

    const sourceText = await SourceText.create({
      title,
      author,
      description,
      difficultyLevel,
      coverImage
    });

    res.status(201).json(sourceText);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Получить все главы для конкретной книги
// @route   GET /api/texts/:textId/chapters
// @access  Public
const getChaptersByText = async (req, res) => {
  try {
    // Ищем главы, у которых поле sourceText совпадает с ID из URL
    const chapters = await Chapter.find({ sourceText: req.params.textId }).sort({ chapterNumber: 1 });
    res.json(chapters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Добавить новую главу к книге
// @route   POST /api/texts/:textId/chapters
// @access  Private/Admin
const createChapter = async (req, res) => {
  try {
    const { chapterNumber, chapterTitle, textContent } = req.body;
    const sourceTextId = req.params.textId;

    const chapter = await Chapter.create({
      sourceText: sourceTextId,
      chapterNumber,
      chapterTitle,
      textContent
    });

    res.status(201).json(chapter);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Обновить книгу (SourceText)
// @route   PUT /api/texts/:id
// @access  Private/Admin
const updateSourceText = async (req, res) => {
  try {
    const { title, author, description, difficultyLevel, coverImage } = req.body;
    const sourceText = await SourceText.findById(req.params.id);

    if (sourceText) {
      sourceText.title = title || sourceText.title;
      sourceText.author = author || sourceText.author;
      sourceText.description = description || sourceText.description;
      sourceText.difficultyLevel = difficultyLevel || sourceText.difficultyLevel;
      sourceText.coverImage = coverImage || sourceText.coverImage;

      const updatedText = await sourceText.save();
      res.json(updatedText);
    } else {
      res.status(404).json({ message: 'Книга не найдена' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Удалить книгу (SourceText)
// @route   DELETE /api/texts/:id
// @access  Private/Admin
const deleteSourceText = async (req, res) => {
  try {
    const sourceText = await SourceText.findById(req.params.id);

    if (sourceText) {
      // Находим все главы этой книги
      const chapters = await Chapter.find({ sourceText: req.params.id });
      const chapterIds = chapters.map(ch => ch._id);

      // Удаляем все результаты, связанные с этими главами
      await Result.deleteMany({ chapter: { $in: chapterIds } });

      // Удаляем сами главы
      await Chapter.deleteMany({ sourceText: req.params.id });
      
      // Удаляем книгу
      await sourceText.deleteOne();
      
      res.json({ message: 'Книга, её главы и все связанные результаты успешно очищены' });
    } else {
      res.status(404).json({ message: 'Книга не найдена' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateChapter = async (req, res) => {
  try {
    const { chapterNumber, chapterTitle, textContent } = req.body;
    const chapter = await Chapter.findById(req.params.id);

    if (chapter) {
      chapter.chapterNumber = chapterNumber || chapter.chapterNumber;
      chapter.chapterTitle = chapterTitle || chapter.chapterTitle;
      chapter.textContent = textContent || chapter.textContent;

      const updatedChapter = await chapter.save();
      res.json(updatedChapter);
    } else {
      res.status(404).json({ message: 'Глава не найдена' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Удалить главу
// @route   DELETE /api/texts/chapters/:id
// @access  Private/Admin
const deleteChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);

    if (chapter) {
      // Удаляем все результаты пользователей, привязанные к этой главе
      await Result.deleteMany({ chapter: req.params.id }); 

      await chapter.deleteOne();
      res.json({ message: 'Глава и все её результаты успешно удалены' });
    } else {
      res.status(404).json({ message: 'Глава не найдена' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSourceTexts,
  createSourceText,
  getChaptersByText,
  createChapter,
  updateSourceText,  // <-- Добавили
  deleteSourceText,   // <-- Добавили
  updateChapter, // <-- Добавили
  deleteChapter
};