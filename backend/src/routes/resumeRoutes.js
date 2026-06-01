import express from 'express';
import { uploadResume, getResumeByUser } from '../controllers/resumeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadResume as multerUpload } from '../middleware/uploadMiddleware.js';
import { validateResumeUpload } from '../validations/resumeValidation.js';

const router = express.Router();

// POST /api/resume/upload
router.post('/upload', protect, multerUpload, validateResumeUpload, uploadResume);

// GET /api/resume/:userId
router.get('/:userId', protect, getResumeByUser);

export default router;
