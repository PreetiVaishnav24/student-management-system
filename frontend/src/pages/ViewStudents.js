// ============================================================
// pages/ViewStudents.js - Main page listing all students
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllStudents, deleteStudent } from '../services/studentService';
import './ViewStudents.css';

const ViewStudents = () => {
  const navigate = useNavigate();

  // ── State ─────────────────────────────────────────────────
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [deleteId, setDeleteId]     = useState(null); // ID of student being deleted
  const [successMsg, setSuccessMsg] = useState('');

  // ── Fetch students ────────────────────────────────────────
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllStudents(searchTerm, gradeFilter);
      setStudents(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load students. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, gradeFilter]);

  // Fetch on component mount and when search/filter changes
  useEffect(() => {
    // Debounce search: wait 400ms after user stops typing
    const timer = setTimeout(fetchStudents, 400);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  // ── Delete handler ────────────────────────────────────────
  const handleDelete = async (id, name) => {
    // Ask for confirmation before deleting
    if (!window.confirm(`Are you sure you want to delete "${name}"?\nThis action cannot be undone.`)) return;

    try {
      setDeleteId(id);
      await deleteStudent(id);
      setSuccessMsg(`"${name}" has been deleted.`);
      // Remove from local state immediately (no need to re-fetch)
      setStudents((prev) => prev.filter((s) => s._id !== id));
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete student.');
    } finally {
      setDeleteId(null);
    }
  };

  // ── Unique grades for filter dropdown ─────────────────────
  const uniqueGrades = [...new Set(students.map((s) => s.grade))].sort();

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="page-wrapper">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Students</h1>
          <p className="page-subtitle">
            {loading ? 'Loading...' : `${students.length} student${students.length !== 1 ? 's' : ''} enrolled`}
          </p>
        </div>
        <Link to="/add" className="btn btn-accent">+ Add Student</Link>
      </div>

      {/* Success / Error alerts */}
      {successMsg && <div className="alert alert-success">✓ {successMsg}</div>}
      {error       && <div className="alert alert-error">⚠ {error}</div>}

      {/* Search & Filter toolbar */}
      <div className="toolbar card">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search by name or email…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-btn" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>

        <select
          className="form-input grade-select"
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
        >
          <option value="">All Grades</option>
          {uniqueGrades.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Main content */}
      {loading ? (
        <div className="spinner-wrapper">
          <div className="spinner" />
          <span>Loading students…</span>
        </div>
      ) : students.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-icon">📋</div>
          <h3>{searchTerm || gradeFilter ? 'No students match your search' : 'No students yet'}</h3>
          <p>{searchTerm || gradeFilter ? 'Try different search terms' : 'Add your first student to get started'}</p>
          {!searchTerm && !gradeFilter && (
            <Link to="/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              + Add First Student
            </Link>
          )}
        </div>
      ) : (
        <div className="card table-card">
          <div className="table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Grade</th>
                  <th>Subject</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={student._id}>
                    <td className="row-num">{index + 1}</td>
                    <td className="student-name">{student.name}</td>
                    <td className="student-email">{student.email}</td>
                    <td>{student.age}</td>
                    <td><span className="badge">{student.grade}</span></td>
                    <td>{student.subject}</td>
                    <td className="actions-cell">
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => navigate(`/edit/${student._id}`)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(student._id, student.name)}
                        disabled={deleteId === student._id}
                      >
                        {deleteId === student._id ? '…' : '🗑 Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewStudents;
