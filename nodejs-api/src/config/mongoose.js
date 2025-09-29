const mongoose = require('mongoose');
require('dotenv').config();

const connectMongoDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/real_estate_db';
    
    await mongoose.connect(uri);
    
    console.log('✅ Connected to MongoDB via Mongoose');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    throw error;
  }
};

const closeMongoDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('📕 MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error.message);
    throw error;
  }
};

module.exports = { 
  connectMongoDB,
  closeMongoDB,
  mongoose 
};