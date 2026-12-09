const mongoose = require('mongoose');

async function connectDB() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_dairy_farming';
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
}

module.exports = connectDB;
