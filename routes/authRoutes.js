const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Когда кто-то делает POST запрос на /register, срабатывает функция registerUser
router.post('/register', registerUser);

// Когда кто-то делает POST запрос на /login, срабатывает loginUser
router.post('/login', loginUser);

module.exports = router;