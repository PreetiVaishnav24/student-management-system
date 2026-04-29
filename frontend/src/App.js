// ============================================================
// App.js - Root component with routing setup
// ============================================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout
import Navbar from './components/Navbar';

// Pages
import ViewStudents from './pages/ViewStudents';
import AddStudent   from './pages/AddStudent';
import EditStudent  from './pages/EditStudent';

// Global styles
import './styles/global.css';

function App() {
  return (
    <Router>
      {/* Navbar is shown on every page */}
      <Navbar />

      {/* Route definitions */}
      <main>
        <Routes>
          {/* Home - view all students */}
          <Route path="/" element={<ViewStudents />} />

          {/* Add a new student */}
          <Route path="/add" element={<AddStudent />} />

          {/* Edit an existing student by their MongoDB _id */}
          <Route path="/edit/:id" element={<EditStudent />} />

          {/* Catch-all: redirect unknown routes to home */}
          <Route path="*" element={<ViewStudents />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
