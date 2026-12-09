const mongoose = require('mongoose');

let cachedPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!cachedPromise) {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_dairy_farming';
    cachedPromise = mongoose.connect(MONGO_URI).catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }
  await cachedPromise;
}

module.exports = connectDB;
