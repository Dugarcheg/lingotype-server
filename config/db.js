const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Подключаемся к базе, используя строку из .env
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Если ошибка (например, неверный пароль) - останавливаем сервер
    process.exit(1); 
  }
};

module.exports = connectDB;