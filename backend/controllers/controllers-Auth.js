
const User = require('../models/models-User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sendOTPEmail = require('../config/email');

// Register new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please provide name, email and password'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: existingUser.isEmailVerified
                    ? 'Email is already registered'
                    : 'Account already exists. Please verify your email.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const otp = crypto.randomInt(100000, 1000000).toString();

        const hashedOTP = crypto
            .createHash('sha256')
            .update(otp)
            .digest('hex');

        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            emailVerificationOTP: hashedOTP,
            otpExpiresAt: Date.now() + 10 * 60 * 1000
        });

        try {
            await sendOTPEmail(normalizedEmail, otp);
        } catch (emailError) {
            console.error('Email Error:', emailError);

            await User.findByIdAndDelete(user._id);

            return res.status(500).json({
                message: 'Unable to send verification email. Please try again.'
            });
        }

        res.status(201).json({
            message: 'OTP sent to your email. Please verify your account.',
            email: normalizedEmail
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Verify email OTP
const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                message: 'Email and OTP are required'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+emailVerificationOTP +otpExpiresAt');

        if (!user) {
            return res.status(404).json({
                message: 'Account not found'
            });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({
                message: 'Email is already verified'
            });
        }

        if (!user.emailVerificationOTP || !user.otpExpiresAt) {
            return res.status(400).json({
                message: 'No verification code found. Please register again.'
            });
        }

        if (user.otpExpiresAt < Date.now()) {
            return res.status(400).json({
                message: 'OTP expired. Please register again.'
            });
        }

        const hashedOTP = crypto
            .createHash('sha256')
            .update(otp.toString())
            .digest('hex');

        if (hashedOTP !== user.emailVerificationOTP) {
            return res.status(400).json({
                message: 'Invalid OTP'
            });
        }

        user.isEmailVerified = true;
        user.emailVerificationOTP = undefined;
        user.otpExpiresAt = undefined;

        await user.save();

        res.status(200).json({
            message: 'Email verified successfully. You can now login.'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please provide email and password'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: 'Please verify your email first'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Admin: Get all registered users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('name email role isEmailVerified createdAt')
            .sort({ createdAt: -1 });

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    verifyOTP,
    loginUser,
    getAllUsers
};
