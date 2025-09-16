const crypto = require('crypto');
const db = require('../knex');
const sendEmail = require('../utils/sendEmail');
const bcrypt = require('bcrypt');
require('dotenv').config();

const config = require('../utils/config');

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await db('users').where({ email }).first();

        if (!user) {
            return res.status(200).json({ message: 'If this email exists, a reset link has been sent.' });
        }

        // 1. Generate token
        const rawToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
        const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 min

        // 2. Store hashed token & expiry
        await db('users')
            .where({ email })
            .update({
                reset_token: hashedToken,
                reset_token_expires: expires,
            });

        // 3. Create email link
        const to = email;
        const link = `${config.FRONTEND_URL}/reset-password?token=${rawToken}&email=${encodeURIComponent(email)}`;
        const subject = 'Reset Password Request';
        const html = `
                        <p>You requested a password reset.</p>
                        <p>Click the link below to reset your password. This link is valid for 15 minutes:</p>
                        <a href="${link}" target="_blank">Reset Password</a>
                    `;


        console.log("API URL: ", config.FRONTEND_URL);

        // 4. Send the email
        await sendEmail({ to, subject, html });

        res.json({ message: 'If this email exists, a reset link has been sent.' });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ error: 'Failed to send forgot password link.' });
    }
};


exports.validateResetToken = async (req, res) => {
    try {
        const { token, email } = req.query;

        if (!token || !email) {
            return res.status(400).json({ message: 'Token and email are required.' });
        }

        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        const user = await db('users')
            .where({ email, reset_token: hashedToken })
            .andWhere('reset_token_expires', '>', new Date())
            .first();

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token.' });
        }

        res.json({ message: 'Token is valid.' });
    } catch (error) {
        throw new Error(error.message);
    }
}

exports.resetPassword = async (req, res) => {
    try {
        const { email, token, password } = req.body;

        if (!email || !token || !password) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        const user = await db('users')
            .where({ email, reset_token: hashedToken })
            .andWhere('reset_token_expires', '>', new Date())
            .first();

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db('users')
            .where({ email })
            .update({
                password: hashedPassword,
                reset_token: null,
                reset_token_expires: null,
            });

        res.json({ message: 'Password reset successful. You can now log in.' });
    } catch (error) {
        throw new Error(error.message);
    }
}
