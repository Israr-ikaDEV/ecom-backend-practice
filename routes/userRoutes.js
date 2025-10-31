import express from 'express';
import { registerUser, loginUser, getUserProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadUser } from '../middleware/uploadMiddleware.js';

const router = express.Router(); // ✅ Correct way to create a router

// @route   POST /api/users/register
// @desc    Register new user (with profile picture)
router.post('/register', uploadUser.single('profileImage'), registerUser);

// @route   POST /api/users/login
// @desc    Login user
router.post('/login', loginUser);

// @route   GET /api/users/profile
// @desc    Get logged-in user profile (Protected)
router.get('/profile', protect, getUserProfile);

export default router;
