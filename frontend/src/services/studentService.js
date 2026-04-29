// ============================================================
// services/studentService.js - All API calls using axios
// ============================================================

import axios from 'axios';

// Base URL for the backend API
// Uses the proxy in package.json during development, or env variable in production
const API_URL = process.env.REACT_APP_API_URL || '/api/students';

// Create an axios instance with default configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all students.
 * @param {string} search - Optional search term (matches name or email)
 * @param {string} grade  - Optional grade filter
 */
export const getAllStudents = async (search = '', grade = '') => {
  const params = {};
  if (search) params.search = search;
  if (grade) params.grade = grade;

  const response = await api.get('/', { params });
  return response.data;
};

/**
 * Fetch a single student by their ID.
 * @param {string} id - MongoDB _id of the student
 */
export const getStudentById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

/**
 * Create a new student.
 * @param {Object} studentData - { name, email, age, grade, subject, phone?, notes? }
 */
export const createStudent = async (studentData) => {
  const response = await api.post('/', studentData);
  return response.data;
};

/**
 * Update an existing student.
 * @param {string} id           - MongoDB _id of the student to update
 * @param {Object} studentData  - Fields to update
 */
export const updateStudent = async (id, studentData) => {
  const response = await api.put(`/${id}`, studentData);
  return response.data;
};

/**
 * Delete a student by ID.
 * @param {string} id - MongoDB _id of the student to delete
 */
export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
