const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// 1. Охранник "Только для авторизованных"
const protect = async (req, res, next) => {
  let token;

  // Проверяем, есть ли заголовок Authorization и начинается ли он со слова Bearer
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Достаем сам токен (отрезаем слово "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // Расшифровываем токен с помощью нашего секретного ключа
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Находим пользователя в базе по ID из токена и убираем пароль из результата
      req.user = await User.findById(decoded.id).select('-password');

      // Пропускаем дальше (к контроллеру)
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// 2. Охранник "Только для Администраторов"
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    // Если юзер существует и он админ - пропускаем
    next();
  } else {
    // Если нет - выдаем ошибку доступа (403 Forbidden)
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

module.exports = { protect, admin };