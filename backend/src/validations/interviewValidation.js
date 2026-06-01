import { body, validationResult } from 'express-validator';

/**
 * Validation rules for creating an interview
 */
export const validateCreateInterview = [
  body('interviewType')
    .notEmpty().withMessage('Interview type is required')
    .isIn(['Technical', 'HR', 'Behavioral']).withMessage('Interview type must be Technical, HR, or Behavioral'),

  body('domain')
    .trim()
    .notEmpty().withMessage('Domain is required'),

  body('difficulty')
    .notEmpty().withMessage('Difficulty is required')
    .isIn(['Beginner', 'Intermediate', 'Advanced']).withMessage('Difficulty must be Beginner, Intermediate, or Advanced'),

  body('duration')
    .optional()
    .isInt({ min: 5, max: 120 }).withMessage('Duration must be between 5 and 120 minutes'),
];

/**
 * Middleware to check validation results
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
