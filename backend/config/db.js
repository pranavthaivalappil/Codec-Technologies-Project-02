const mongoose = require('mongoose');

let isMemoryDb = false;
const memoryDb = {
  messages: []
};

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://localhost:27017/weconnect';
    console.log(`Attempting connection to MongoDB at: ${connStr}...`);
    
    // Attempt connecting with a 3 second timeout for quick fallback response
    await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('✅ MongoDB connected successfully.');
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    console.log('⚠️ Activating in-memory database fallback. Data will not persist across server restarts.');
    isMemoryDb = true;
  }
};

const getIsMemoryDb = () => isMemoryDb;
const getMemoryDb = () => memoryDb;

module.exports = {
  connectDB,
  getIsMemoryDb,
  getMemoryDb
};
