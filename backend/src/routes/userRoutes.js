import express from 'express';
import { updateProfile, changePassword, deleteAccount } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// PUT /api/users/profile
router.put('/profile', protect, updateProfile);

// PUT /api/users/change-password
router.put('/change-password', protect, changePassword);

// DELETE /api/users/account
router.delete('/account', protect, deleteAccount);

export default router;
