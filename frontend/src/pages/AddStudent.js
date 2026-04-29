// ============================================================
// pages/AddStudent.js - Page for adding a new student
// ============================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { createStudent } from '../services/studentService';
import './FormPage.css';

const AddStudent = () => {
  const navigate = useNavigate();

  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  // Handle form submission
  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError('');

      await createStudent(formData);

      setSuccess(`🎉 "${formData.name}" was added successfully!`);

      // Redirect to student list after a short delay
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add student. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Breadcrumb navigation */}
      <div className="breadcrumb">
        <Link to="/">Students</Link>
        <span className="breadcrumb-sep">›</span>
        <span>Add Student</span>
      </div>

      <div className="form-page-header">
        <h1>Add New Student</h1>
        <p className="page-subtitle">Fill in the details below to enroll a new student.</p>
      </div>

      {/* Alert messages */}
      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">⚠ {error}</div>}

      <div className="card">
        <StudentForm
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Add Student"
        />
      </div>
    </div>
  );
};

export default AddStudent;
