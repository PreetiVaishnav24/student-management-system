// ============================================================
// models/Student.js - Mongoose schema for a Student document
// ============================================================

const mongoose = require('mongoose');

/**
 * Student Schema
 * Defines the shape and validation rules for student documents in MongoDB.
 */
const studentSchema = new mongoose.Schema(
  {
    // Full name of the student
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,              // Remove leading/trailing whitespace
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },

    // Student email address (must be unique)
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,         // Normalize to lowercase before saving
      match: [
        /^\S+@\S+\.\S+$/,
        'Please enter a valid email address',
      ],
    },

    // Age of the student
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [5, 'Age must be at least 5'],
      max: [100, 'Age cannot exceed 100'],
    },

    // Grade/class the student belongs to
    grade: {
      type: String,
      required: [true, 'Grade is required'],
      trim: true,
    },

    // Academic subject or course
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },

    // Phone number (optional)
    phone: {
      type: String,
      trim: true,
      default: '',
    },

    // Additional notes about the student (optional)
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Export the model — "Student" maps to the "students" collection in MongoDB
module.exports = mongoose.model('Student', studentSchema);
