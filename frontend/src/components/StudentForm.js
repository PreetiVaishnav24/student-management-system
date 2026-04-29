// ============================================================
// components/StudentForm.js - Reusable form for Add & Edit pages
// ============================================================

import React, { useState, useEffect } from 'react';
import './StudentForm.css';

// Default empty form state
const EMPTY_FORM = {
  name: '',
  email: '',
  age: '',
  grade: '',
  subject: '',
  phone: '',
  notes: '',
};

/**
 * StudentForm - A controlled form component used for both adding and editing students.
 *
 * Props:
 *   initialData  {Object}   - Existing student data (for edit mode), otherwise undefined
 *   onSubmit     {Function} - Called with form data when the form is submitted
 *   loading      {Boolean}  - Show loading state on submit button
 *   submitLabel  {String}   - Label for the submit button
 */
const StudentForm = ({ initialData, onSubmit, loading, submitLabel = 'Save Student' }) => {
  // Form field values
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Validation errors per field
  const [errors, setErrors] = useState({});

  // When editing: populate form with existing student data
  useEffect(() => {
    if (initialData) {
      setFormData({
        name:    initialData.name    || '',
        email:   initialData.email   || '',
        age:     initialData.age     || '',
        grade:   initialData.grade   || '',
        subject: initialData.subject || '',
        phone:   initialData.phone   || '',
        notes:   initialData.notes   || '',
      });
    }
  }, [initialData]);

  // ── Handlers ─────────────────────────────────────────────

  // Update a single field in formData
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for the field being edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // ── Validation ────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = 'Name is required';
    else if (formData.name.trim().length < 2)
      newErrors.name = 'Name must be at least 2 characters';

    if (!formData.email.trim())
      newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = 'Enter a valid email address';

    if (!formData.age)
      newErrors.age = 'Age is required';
    else if (formData.age < 5 || formData.age > 100)
      newErrors.age = 'Age must be between 5 and 100';

    if (!formData.grade.trim())
      newErrors.grade = 'Grade is required';

    if (!formData.subject.trim())
      newErrors.subject = 'Subject is required';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Convert age to number before submitting
    onSubmit({ ...formData, age: Number(formData.age) });
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      {/* Row 1: Name + Email */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="e.g. Priya Sharma"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="e.g. priya@school.edu"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      {/* Row 2: Age + Grade + Subject */}
      <div className="form-row form-row-3">
        <div className="form-group">
          <label className="form-label" htmlFor="age">Age *</label>
          <input
            id="age"
            name="age"
            type="number"
            className={`form-input ${errors.age ? 'error' : ''}`}
            placeholder="e.g. 16"
            value={formData.age}
            onChange={handleChange}
            min="5"
            max="100"
          />
          {errors.age && <span className="form-error">{errors.age}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="grade">Grade / Class *</label>
          <input
            id="grade"
            name="grade"
            type="text"
            className={`form-input ${errors.grade ? 'error' : ''}`}
            placeholder="e.g. Grade 10 or B.Sc Yr 2"
            value={formData.grade}
            onChange={handleChange}
          />
          {errors.grade && <span className="form-error">{errors.grade}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject *</label>
          <input
            id="subject"
            name="subject"
            type="text"
            className={`form-input ${errors.subject ? 'error' : ''}`}
            placeholder="e.g. Mathematics"
            value={formData.subject}
            onChange={handleChange}
          />
          {errors.subject && <span className="form-error">{errors.subject}</span>}
        </div>
      </div>

      {/* Row 3: Phone (optional) */}
      <div className="form-group">
        <label className="form-label" htmlFor="phone">Phone Number <span className="optional">(optional)</span></label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="form-input"
          placeholder="e.g. +91 98765 43210"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      {/* Row 4: Notes (optional) */}
      <div className="form-group">
        <label className="form-label" htmlFor="notes">Notes <span className="optional">(optional)</span></label>
        <textarea
          id="notes"
          name="notes"
          className="form-textarea"
          placeholder="Any additional notes about the student..."
          value={formData.notes}
          onChange={handleChange}
          rows={3}
        />
      </div>

      {/* Submit Button */}
      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="btn-spinner"></span>
              Saving...
            </>
          ) : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
