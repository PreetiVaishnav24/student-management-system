// ============================================================
// routes/studentRoutes.js - Student API route definitions
// ============================================================

const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

// Route: /api/students
router
  .route('/')
  .get(getAllStudents)    // GET  - fetch all students (with optional search/filter)
  .post(createStudent);  // POST - create a new student

// Route: /api/students/:id
router
  .route('/:id')
  .get(getStudentById)     // GET    - fetch one student by ID
  .put(updateStudent)      // PUT    - update a student by ID
  .delete(deleteStudent);  // DELETE - delete a student by ID

module.exports = router;
