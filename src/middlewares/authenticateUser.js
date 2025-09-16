function authenticateUser(req, res, next) {
    const userDataRaw = req.cookies?.userData;

    if (!userDataRaw) {
        return res.status(401).json({ error: 'User not logged in' });
    }

    try {
        const user_data = JSON.parse(userDataRaw);
        req.user = user_data; // Attach to request for downstream use
        next();
    } catch (err) {
        return res.status(400).json({ error: 'Invalid user data in cookie' });
    }
}

module.exports = authenticateUser;
