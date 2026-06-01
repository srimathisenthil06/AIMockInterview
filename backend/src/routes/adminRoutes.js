import express from 'express';
import { getAllUsers, getAllInterviews, deleteUser, deleteInterview } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/adminMiddleware.js';

const router = express.Router();

// All admin routes require authentication + admin role
router.use(protect, adminOnly);

// GET /api/admin/users
router.get('/users', getAllUsers);

// GET /api/admin/interviews
router.get('/interviews', getAllInterviews);

// DELETE /api/admin/user/:id
router.delete('/user/:id', deleteUser);

// DELETE /api/admin/interview/:id
router.delete('/interview/:id', deleteInterview);

export default router;
