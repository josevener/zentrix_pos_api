const db = require('../knex');
const bcrypt = require('bcrypt');

const getCookieOptions = (rememberMe) => ({
    httpOnly: false,
    secure: false,
    sameSite: 'lax',
    ...(rememberMe ? { maxAge: 1000 * 60 * 60 * 24 } : {}) // 1 day in ms
});

exports.signup = async (req, res) => {
    let { name, email, password } = req.body;

    name = name?.trim();
    email = email?.trim();
    password = password?.trim();

    // verify email domain validity (e.g. johndoe+@+gmail+.com)
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const errors = [];

    if (!name) {
        errors.push({ field: 'name', message: 'Name is required.' });
    }

    if (!email) {
        errors.push({ field: 'email', message: 'Email is required.' });
    }
    else if (!re.test(email)) {
        errors.push({ field: 'email', message: 'Email is not valid. Please use valid email address.' });
    }

    if (!password) {
        errors.push({ field: 'password', message: 'Password is required.' });
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    try {
        const existingUser = await db('users').where({ email }).first();

        if (existingUser) return res.status(400).json({ field: 'email', error: 'Email already exists. Please use different email.' });

        // Validate new password
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                field: 'password',
                error: `Password must be at least 8 characters long 
                        and include uppercase, lowercase, numbers, and 
                        special characters`
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db('users')
            .insert({ name, email, password: hashedPassword })
            .returning(['id', 'name', 'email']);

        res.status(201).json({ message: 'Your registration has been successful' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ field: 'none', error: 'Signup failed' });
    }
};

exports.login = async (req, res) => {
    let { email, password, rememberMe } = req.body;

    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    email = email?.trim();
    password = password?.trim();

    const cookieOptions = getCookieOptions(rememberMe);

    const errors = [];

    if (!email) {
        errors.push({ field: 'email', message: 'Email can\'t be empty. Please enter your registered email address.' });
    } else if (!re.test(email)) {
        errors.push({ field: 'email', message: 'Email doesn\' exist. Please use valid email address.' });
    }

    if (!password) {
        errors.push({ field: 'password', message: 'Password can\'t be empty. Please enter your password.' });
    }

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    try {
        const user = await db('users').where({ email }).first();
        if (!user) return res.status(400).json({ field: 'email', error: 'Email doesn\' exist. Please use valid email address.' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ field: 'password', error: 'Incorrect password. Please use correct password.' });

        const userData = { id: user.id, name: user.name, email: user.email, created_at: user.created_at };

        res.cookie('userData', JSON.stringify(userData), cookieOptions);

        res.json({ user: userData });
    } catch (error) {
        res.status(500).json({ field: 'none', error: 'Login failed' });
    }
};

exports.logout = (req, res) => {
    res.clearCookie('userData', {
        httpOnly: false,
        secure: false,
        sameSite: 'lax',
    });
    res.status(200).json({ message: 'Logged out successfully' });
};