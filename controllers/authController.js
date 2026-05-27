const User = require('../models/userModel');
const Profile = require('../models/profileModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Функция для генерации токена (чтобы не писать один и тот же код дважды)
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Токен будет жить 30 дней
  });
};

// @desc    Регистрация нового пользователя
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Проверяем, существует ли уже такой юзер
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 2. Хэшируем пароль
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Создаем пользователя
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    if (user) {
      // 4. СРАЗУ ЖЕ создаем ему пустой профиль (Связь 1:1)
      await Profile.create({ user: user._id });

      // 5. Отвечаем фронтенду (отдаем данные и токен)
      res.status(201).json({
        _id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Вход пользователя (Логин)
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Ищем пользователя по email
    const user = await User.findOne({ email });

    // 2. Проверяем, найден ли юзер и совпадает ли пароль
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };