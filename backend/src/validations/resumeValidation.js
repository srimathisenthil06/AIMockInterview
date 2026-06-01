import { validationResult } from 'express-validator';

/**
 * Middleware to validate resume upload request
 * Checks that a file was actually attached
 */
export const validateResumeUpload = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Resume file is required. Please upload a PDF or Word document.',
    });
  }
  next();
};

/**
 * Generic validation error handler
 */
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};
