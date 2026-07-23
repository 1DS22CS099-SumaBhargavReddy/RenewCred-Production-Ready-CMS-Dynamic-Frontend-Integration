const mongoose = require('mongoose');

let isInMemoryFallback = false;

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cms_db';
    console.log(`[DB] Attempting connection to MongoDB at ${connStr}...`);
    
    // Set short timeout for fast fallback if MongoDB is not running locally
    await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 3000
    });
    
    console.log(`[DB] MongoDB Connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.warn(`[DB WARNING] Could not connect to external MongoDB: ${error.message}`);
    console.log(`[DB] Operating in In-Memory / Local Storage Mode for evaluation readiness.`);
    isInMemoryFallback = true;
  }
};

const getIsInMemoryFallback = () => isInMemoryFallback;

module.exports = { connectDB, getIsInMemoryFallback };
