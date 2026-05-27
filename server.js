const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json()); 

// ... предыдущие роуты ...
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/texts', require('./routes/textRoutes'));
app.use('/api/results', require('./routes/resultRoutes')); // <-- Добавили эту строку
app.use('/api/achievements', require('./routes/achievementRoutes'));
app.use('/api/profiles', require('./routes/profileRoutes'));
// ...

app.get('/', (req, res) => {
  res.send('LingoType API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});