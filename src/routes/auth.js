const express = require('express');
const { signup, login, logout } = require('../controllers/AuthController');
const { forgotPassword, resetPassword, validateResetToken } = require('../controllers/PasswordController');
const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);

router.put('/reset-password', resetPassword);
router.post('/forgot-password', forgotPassword);
router.get('/validate-reset-token', validateResetToken)

module.exports = router;
