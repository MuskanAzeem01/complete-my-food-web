
const express = require('express');
const router = express.Router();

const {
    registerUser,
    verifyOTP,
    loginUser,
    getAllUsers
} = require('../controllers/controllers-Auth');

const { protect, adminOnly } = require('../middleware/auth');

// Register
router.post('/register', registerUser);

// Verify email OTP
router.post('/verify-otp', verifyOTP);

// Login
router.post('/login', loginUser);

// Admin: Get all registered users
router.get('/users', protect, adminOnly, getAllUsers);

module.exports = router;
