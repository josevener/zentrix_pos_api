const db = require('../knex');
const bcrypt = require('bcrypt');
const upload = require('../utils/upload');

exports.updateMe = async (req, res) => {
    const userId = req.user.id;
    const { name, email } = req.body;

    try {

        // Explicitly select the password field to ensure it's included
        const user = await db('users')
            .where({ id: userId })
            .select('id', 'name', 'email', 'password').first();

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Validate email uniqueness, excluding the current user's email
        if (email !== user.email) {
            const existingEmail = await db('users').where({ email }).first();
            if (existingEmail) {
                return res.status(400).json({ error: 'Email is already in use' });
            }
        }

        // verify email domain validity (e.g. johndoe+@+gmail+.com)
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!re.test(email)) {
            return res.status(400).json({ error: 'Email is not valid. Please use valid email address.' });
        }

        // Update the user info in the database
        const updatedUser = await db('users')
            .where({ id: userId })
            .update({ name, email })
            .returning(['id', 'name', 'email', 'created_at']);

        if (!updatedUser || updatedUser.length === 0) {
            return res.status(500).json({ error: 'Failed to update user information' });
        }

        res.json(updatedUser[0]);
    } catch (error) {
        console.error(`Error while updating user ${userId}:`, error.message);
        res.status(500).json({ error: 'Failed to update user information' });
    }
};

exports.updatePassword = async (req, res) => {
    const userId = req.user.id;
    const { password, oldPassword } = req.body;

    try {

        const user = await db('users')
            .where({ id: userId })
            .select('id', 'name', 'email', 'password').first();

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Check if old password is correct
        const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);

        if (!isPasswordCorrect) {
            return res.status(400).json({ error: 'Current password is incorrect' });
        }

        // Check if new password is the same as old password
        const isSamePassword = await bcrypt.compare(password, user.password);
        if (isSamePassword) {
            return res.status(400).json({ error: 'New password cannot be the same as the old password' });
        }

        // Validate new password
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                error: `New password must be at least 8 characters long 
                        and include uppercase, lowercase, numbers, and 
                        special characters`
            });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update the password in the database
        const updatedUser = await db('users')
            .where({ id: userId })
            .update({ password: hashedPassword })
            .returning(['id', 'name', 'email', 'created_at']);

        if (!updatedUser || updatedUser.length === 0) {
            return res.status(500).json({ error: 'Failed to update password' });
        }

        res.json(updatedUser[0]);
    } catch (error) {
        console.error(`Error while updating user ${userId}:`, error.message);
        res.status(500).json({ error: 'Failed to update password' });
    }
};

exports.getMe = async (req, res) => {
    const userId = req.user.id;

    try {
        const user = await db('users')
            .select('id', 'name', 'image_url', 'email', 'created_at')
            .where({ id: userId })
            .first();

        if (!user) return res.status(404).json({ error: 'User not found' });

        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch user info' });
    }
};

exports.allUsers = async (req, res) => {
    try {
        const users = await db('users')
            .select('id', 'name', 'email', 'created_at')
            .orderBy('id');

        if (!users) return res.status(404).json({ error: 'Users not found' });

        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch all users' });
    }
}

exports.deleteOwnAccount = async (req, res) => {
    const userId = req.user.id;

    try {
        await db('users').where({ id: userId }).del();
        res.json({ message: 'User deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

exports.getMyTasks = async (req, res) => {
    try {
        const userId = req.user.id;

        const { status } = req.query;

        const query = db('tasks').where('user_id', userId);

        if (status) query.andWhere('status', status);

        query.orderBy('id', 'asc');

        const tasks = await query;

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch user tasks' });
    }
};

exports.changeProfilePicture = (req, res) => {
    // Call the multer upload function for handling the image upload
    upload.single('image')(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const userId = req.user.id; // Assuming you have the user ID from JWT or session

        // Define the file path to store in the database or return to the frontend
        const imagePath = `/uploads/${req.file.filename}`;  // Local file path

        try {
            // Update the user's profile picture URL in the database
            const updatedUser = await db('users')  // Assuming you're using Knex.js for DB querying
                .where('id', userId)
                .update({ image_url: imagePath }); // Update the `image_url` field with the file path

            if (updatedUser) {
                // Respond with a success message and the image URL
                res.json({
                    message: 'Profile picture updated successfully!',
                    imageUrl: imagePath,  // The updated image URL to send back to the frontend
                });
            } else {
                // If no user was updated (could mean the user doesn't exist)
                res.status(404).json({ error: 'User not found or unable to update profile picture' });
            }
        } catch (error) {
            // Handle any errors that occur while updating the database
            console.error(error);
            res.status(500).json({ error: 'Failed to update profile picture' });
        }
    });
};
