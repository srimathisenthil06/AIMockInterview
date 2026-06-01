import express from 'express';
import { addQuestion, getQuestionsByInterview, updateQuestion } from '../controllers/questionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/questions/add
router.post('/add', protect, addQuestion);

// GET /api/questions/interview/:interviewId
router.get('/interview/:interviewId', protect, getQuestionsByInterview);

// PUT /api/questions/:id
router.put('/:id', protect, updateQuestion);

export default router;
