/**
 * Custom error class for API errors
 */
class ApiError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.name = 'ApiError';
  }
}

/**
 * Create standardized error response
 */
const createErrorResponse = (message, errors = null) => {
  const response = {
    error: true,
    message: message
  };
  
  if (errors) {
    response.errors = errors;
  }
  
  return response;
};

/**
 * Create standardized success response
 */
const createSuccessResponse = (data, message = null) => {
  const response = {
    error: false,
    data: data
  };
  
  if (message) {
    response.message = message;
  }
  
  return response;
};

/**
 * Error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // Handle Joi validation errors
  if (err.isJoi) {
    const errors = err.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    
    return res.status(400).json(createErrorResponse(
      'Validation failed',
      errors
    ));
  }
  
  // Handle custom API errors
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json(createErrorResponse(
      err.message,
      err.errors
    ));
  }
  
  // Handle MySQL errors
  if (err.code) {
    switch (err.code) {
      case 'ER_DUP_ENTRY':
        return res.status(409).json(createErrorResponse(
          'Duplicate entry found'
        ));
      case 'ER_NO_REFERENCED_ROW_2':
        return res.status(400).json(createErrorResponse(
          'Referenced record does not exist'
        ));
      case 'ECONNREFUSED':
        return res.status(503).json(createErrorResponse(
          'Database connection failed'
        ));
      default:
        console.error('Database error:', err);
        return res.status(500).json(createErrorResponse(
          'Database error occurred'
        ));
    }
  }
  
  // Handle MongoDB errors
  if (err.name === 'MongoError' || err.name === 'MongoServerError') {
    return res.status(503).json(createErrorResponse(
      'Database connection failed'
    ));
  }
  
  // Default error
  return res.status(500).json(createErrorResponse(
    'Internal server error'
  ));
};

/**
 * 404 handler middleware
 */
const notFoundHandler = (req, res) => {
  res.status(404).json(createErrorResponse(
    `Route ${req.originalUrl} not found`
  ));
};

/**
 * Async wrapper for handling async route errors
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  ApiError,
  createErrorResponse,
  createSuccessResponse,
  errorHandler,
  notFoundHandler,
  asyncHandler
};