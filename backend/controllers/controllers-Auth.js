
const User = require('../models/models-User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sendOTPEmail = require('../config/email');

const OTP_EXPIRY = 10 * 60 * 1000;
const OTP_COOLDOWN = 60 * 1000;

// Generate and send OTP
const generateAndSendOTP = async (user) => {
    const otp = crypto.randomInt(100000, 1000000).toString();

    const hashedOTP = crypto
        .createHash('sha256')
        .update(otp)
        .digest('hex');

    user.emailVerificationOTP = hashedOTP;
    user.otpExpiresAt = new Date(Date.now() + OTP_EXPIRY);
    user.otpLastSentAt = new Date();

    await user.save();

    try {
        await sendOTPEmail(user.email, otp);
    } catch (error) {
        user.emailVerificationOTP = undefined;
        user.otpExpiresAt = undefined;
        user.otpLastSentAt = undefined;

        await user.save();

        console.error('OTP Email Error:', error);
        throw new Error('Unable to send OTP email. Please try again.');
    }
};

// Register new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please provide name, email and password'
            });
        }

        if (typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        }).select('+otpLastSentAt');

        if (existingUser) {
            if (existingUser.isEmailVerified) {
                return res.status(409).json({
                    message: 'Email is already registered'
                });
            }

            const lastSent = existingUser.otpLastSentAt
                ? new Date(existingUser.otpLastSentAt).getTime()
                : 0;

            const remaining = OTP_COOLDOWN - (Date.now() - lastSent);

            if (remaining > 0) {
                return res.status(200).json({
                    message: 'Verification code was recently sent. Please check your email.',
                    email: normalizedEmail,
                    resendAvailableIn: Math.ceil(remaining / 1000)
                });
            }

            await generateAndSendOTP(existingUser);

            return res.status(200).json({
                message: 'A new verification code has been sent to your email.',
                email: normalizedEmail
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        await generateAndSendOTP(user);

        return res.status(201).json({
            message: 'OTP sent to your email. Please verify your account.',
            email: normalizedEmail
        });

    } catch (error) {
        console.error('Registration Error:', error);

        return res.status(500).json({
            message: error.message || 'Unable to register. Please try again.'
        });
    }
};

// Resend OTP
const resendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || typeof email !== 'string') {
            return res.status(400).json({
                message: 'Email is required'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        }).select('+emailVerificationOTP +otpExpiresAt +otpLastSentAt');

        if (!user) {
            return res.status(404).json({
                message: 'Account not found. Please register first.'
            });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({
                message: 'Email is already verified. Please login.'
            });
        }

        const lastSent = user.otpLastSentAt
            ? new Date(user.otpLastSentAt).getTime()
            : 0;

        const remaining = OTP_COOLDOWN - (Date.now() - lastSent);

        if (remaining > 0) {
            return res.status(429).json({
                message: `Please wait ${Math.ceil(remaining / 1000)} seconds before requesting another OTP.`,
                resendAvailableIn: Math.ceil(remaining / 1000)
            });
        }

        await generateAndSendOTP(user);

        return res.status(200).json({
            message: 'A new verification code has been sent to your email.'
        });

    } catch (error) {
        console.error('Resend OTP Error:', error);

        return res.status(500).json({
            message: error.message || 'Unable to resend OTP. Please try again.'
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

        if (!/^\d{6}$/.test(String(otp))) {
            return res.status(400).json({
                message: 'Please enter a valid 6-digit OTP'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+emailVerificationOTP +otpExpiresAt +otpLastSentAt');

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
                message: 'No active verification code found. Please request a new OTP.'
            });
        }

        if (new Date(user.otpExpiresAt).getTime() < Date.now()) {
            return res.status(400).json({
                message: 'OTP expired. Please request a new one.'
            });
        }

        const hashedOTP = crypto
            .createHash('sha256')
            .update(String(otp))
            .digest('hex');

        const isMatch = crypto.timingSafeEqual(
            Buffer.from(hashedOTP, 'hex'),
            Buffer.from(user.emailVerificationOTP, 'hex')
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid OTP'
            });
        }

        user.isEmailVerified = true;
        user.emailVerificationOTP = undefined;
        user.otpExpiresAt = undefined;
        user.otpLastSentAt = undefined;

        await user.save();

        return res.status(200).json({
            message: 'Email verified successfully. You can now login.'
        });

    } catch (error) {
        console.error('Verify OTP Error:', error);

        return res.status(500).json({
            message: error.message || 'Unable to verify OTP.'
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

        return res.status(200).json({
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
        return res.status(500).json({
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

        return res.status(200).json(users);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    resendOTP,
    verifyOTP,
    loginUser,
    getAllUsers
};
