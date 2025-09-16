const jwt = require('jsonwebtoken');
const SECRET_KEY = 'your_secret_key';

exports.verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"
    if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // Contains user id and email
        next();
    } catch (err) {
        res.status(400).json({ error: 'Invalid token.' });
    }
};
