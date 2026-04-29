// ============================================================
// components/Navbar.js - Top navigation bar
// ============================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  // useLocation lets us know which page is currently active
  const location = useLocation();

  // Helper to apply "active" class to the current page link
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand / Logo */}
        <Link to="/" className="navbar-brand">
          <span className="navbar-icon">🎓</span>
          <span>EduTrack</span>
        </Link>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Students
          </Link>
          <Link
            to="/add"
            className={`nav-link nav-link-cta ${isActive('/add') ? 'active' : ''}`}
          >
            + Add Student
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
