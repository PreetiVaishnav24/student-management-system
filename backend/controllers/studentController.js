// ============================================================
// controllers/studentController.js - Business logic for students
// ============================================================

const Student = require('../models/Student');

// ── GET /api/students ─────────────────────────────────────────
/**
 * Fetch all students.
 * Supports optional search by name or email via ?search= query param.
 */
const getAllStudents = async (req, res, next) => {
  try {
    const { search, grade, subject } = req.query;

    // Build a dynamic filter object
    let filter = {};

    // If a search term is provided, match against name or email (case-insensitive)
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Optional: filter by grade
    if (grade) filter.grade = { $regex: grade, $options: 'i' };

    // Optional: filter by subject
    if (subject) filter.subject = { $regex: subject, $options: 'i' };

    // Fetch matching students, newest first
    const students = await Student.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    next(error); // Pass error to the global error handler
  }
};

// ── GET /api/students/:id ─────────────────────────────────────
/**
 * Fetch a single student by their MongoDB _id.
 */
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    // If no student found, return 404
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// ── POST /api/students ────────────────────────────────────────
/**
 * Create a new student record.
 * Expects: { name, email, age, grade, subject, phone?, notes? } in req.body
 */
const createStudent = async (req, res, next) => {
  try {
    const { name, email, age, grade, subject, phone, notes } = req.body;

    // Create and save the new student document
    const newStudent = await Student.create({
      name,
      email,
      age,
      grade,
      subject,
      phone,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: newStudent,
    });
  } catch (error) {
    // Handle duplicate email error from MongoDB
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A student with this email already exists',
      });
    }
    next(error);
  }
};

// ── PUT /api/students/:id ─────────────────────────────────────
/**
 * Update an existing student by their MongoDB _id.
 * Only fields provided in the body will be updated.
 */
const updateStudent = async (req, res, next) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return the updated document
        runValidators: true, // Re-run schema validators on update
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: updatedStudent,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A student with this email already exists',
      });
    }
    next(error);
  }
};

// ── DELETE /api/students/:id ──────────────────────────────────
/**
 * Delete a student by their MongoDB _id.
 */
const deleteStudent = async (req, res, next) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: deletedStudent,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
