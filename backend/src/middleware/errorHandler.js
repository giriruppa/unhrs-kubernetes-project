// Central error handler - catches all errors in one place
// Instead of handling errors in every route separately

const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.stack);

  // Default error
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // PostgreSQL specific errors
  if (err.code === '23505') {
    statusCode = 409;
    message = 'Record already exists (duplicate entry)';
  }

  if (err.code === '23503') {
    statusCode = 400;
    message = 'Referenced record does not exist';
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Only show detailed error in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;