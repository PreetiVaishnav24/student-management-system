// ============================================================
// config/db.js - MongoDB connection configuration
// ============================================================

const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the URI from environment variables.
 * Exits the process if connection fails (critical startup error).
 */
const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    // Exit with failure code — app cannot run without a database
    process.exit(1);
  }
};

module.exports = connectDB;
