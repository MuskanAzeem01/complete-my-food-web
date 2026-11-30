
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',

    pool: true,
    maxConnections: 3,
    maxMessages: 100,

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTPEmail = async (email, otp) => {
    await transporter.sendMail({
        from: `"Spicy Bite" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Spicy Bite - Email Verification',
        text: `Your verification code is ${otp}. It expires in 10 minutes.`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
                <h2>Welcome to Spicy Bite!</h2>
                <p>Your verification code is:</p>
                <h1 style="letter-spacing: 5px;">${otp}</h1>
                <p>This code expires in 10 minutes.</p>
            </div>
        `
    });
};

module.exports = sendOTPEmail;
