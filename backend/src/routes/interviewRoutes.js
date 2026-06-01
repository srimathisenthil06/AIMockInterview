import express from 'express';
import {
  createInterview,
  getInterviewsByUser,
  getInterviewById,
  startInterview,
  completeInterview,
  deleteInterview,
} from '../controllers/interviewController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateCreateInterview, handleValidationErrors } from '../validations/interviewValidation.js';

const router = express.Router();

// POST /api/interviews/create
router.post('/create', protect, validateCreateInterview, handleValidationErrors, createInterview);

// GET /api/interviews/user/:userId
router.get('/user/:userId', protect, getInterviewsByUser);

// GET /api/interviews/:id
router.get('/:id', protect, getInterviewById);

// PUT /api/interviews/start/:id
router.put('/start/:id', protect, startInterview);

// PUT /api/interviews/complete/:id
router.put('/complete/:id', protect, completeInterview);

// DELETE /api/interviews/:id
router.delete('/:id', protect, deleteInterview);

export default router;
