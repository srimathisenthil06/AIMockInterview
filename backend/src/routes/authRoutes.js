import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRegister, validateLogin, handleValidationErrors } from '../validations/authValidation.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', validateRegister, handleValidationErrors, register);

// POST /api/auth/login
router.post('/login', validateLogin, handleValidationErrors, login);

// GET /api/auth/me
router.get('/me', protect, getMe);

export default router;
