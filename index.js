const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
require('dotenv').config();

// إعدادات
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// اتصال بقاعدة البيانات
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ متصل بقاعدة بيانات MongoDB');
  })
  .catch((err) => {
    console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err);
  });

// نقطة اختبار
app.get('/', (req, res) => {
  res.send('SERA Mining Backend API');
});

// ربط راوتر المصادقة
app.use('/api/auth', require('./routes/auth'));

// استماع
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
}); 