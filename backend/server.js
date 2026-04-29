// ============================================================
// server.js - Entry point for the Student Management API
// ============================================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ── Middleware ────────────────────────────────────────────────
// Enable Cross-Origin Resource Sharing (so React frontend can talk to this API)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────
// All student-related routes are prefixed with /api/students
app.use('/api/students', studentRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Student Management API is running 🚀' });
});

// ── Error Handling Middleware ─────────────────────────────────
// Must be placed AFTER routes so it catches errors from them
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
