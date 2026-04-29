// ============================================================
// middleware/errorHandler.js - Global error handling middleware
// ============================================================

/**
 * Central error handler for all unhandled errors in the app.
 * Express recognizes this as an error handler because it has 4 parameters (err, req, res, next).
 */
const errorHandler = (err, req, res, next) => {
  // Log the full error stack for debugging (server-side only)
  console.error('❌ Error:', err.stack);

  // Default error response
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle Mongoose CastError (invalid MongoDB ObjectId format)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ID format: ${err.value}`;
  }

  // Handle Mongoose ValidationError (schema validation failures)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    // Collect all validation error messages into one string
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Include stack trace only in development mode
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
