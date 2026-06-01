import express from 'express';
import { generateEvaluation, getEvaluationByInterview } from '../controllers/evaluationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/evaluation/generate
router.post('/generate', protect, generateEvaluation);

// GET /api/evaluation/:interviewId
router.get('/:interviewId', protect, getEvaluationByInterview);

export default router;
