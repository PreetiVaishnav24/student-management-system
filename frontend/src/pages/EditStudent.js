// ============================================================
// pages/EditStudent.js - Page for editing an existing student
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { getStudentById, updateStudent } from '../services/studentService';
import './FormPage.css';

const EditStudent = () => {
  // Get the student's :id from the URL (e.g. /edit/64abc...)
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent]   = useState(null);
  const [loading, setLoading]   = useState(false); // Form submit loading
  const [fetching, setFetching] = useState(true);  // Initial data fetch loading
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  // ── Fetch existing student data on mount ──────────────────
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        setFetching(true);
        const data = await getStudentById(id);
        setStudent(data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Student not found.');
      } finally {
        setFetching(false);
      }
    };
    fetchStudent();
  }, [id]);

  // ── Handle form submission ────────────────────────────────
  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      setError('');
      await updateStudent(id, formData);
      setSuccess('✓ Student updated successfully!');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update student. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Loading state while fetching student ──────────────────
  if (fetching) {
    return (
      <div className="page-wrapper">
        <div className="spinner-wrapper">
          <div className="spinner" />
          <span>Loading student data…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Students</Link>
        <span className="breadcrumb-sep">›</span>
        <span>Edit Student</span>
      </div>

      <div className="form-page-header">
        <h1>Edit Student</h1>
        {student && (
          <p className="page-subtitle">Editing profile for <strong>{student.name}</strong></p>
        )}
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">⚠ {error}</div>}

      {student && (
        <div className="card">
          <StudentForm
            initialData={student}
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Update Student"
          />
        </div>
      )}
    </div>
  );
};

export default EditStudent;
