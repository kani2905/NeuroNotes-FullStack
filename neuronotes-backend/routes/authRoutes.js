const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  getMyProfile,
  updateMyProfile,
} = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

// @route   POST /api/auth/register
// @desc    Register a new user
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    Login user and get token
router.post('/login', loginUser);

// @route   POST /api/auth/logout
// @desc    Logout user (frontend can just delete token, optional server logic)
router.post('/logout', logoutUser);

// @route   GET /api/auth/me
// @desc    Get current logged-in user's profile
router.get('/me', protect, getMyProfile);

// @route   PUT /api/auth/me
// @desc    Update user's profile (name, email, etc.)
router.put('/me', protect, updateMyProfile);

module.exports = router;
