const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const taskRoutes = require('./routes/tasks');
const userRoutes = require('./routes/users');
const authRoutes = require('./routes/auth');
const posRoutes = require('./routes/pos');

const app = express();
const PORT = 4100;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/tasks', taskRoutes);
app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/api/pos', posRoutes);

// Serve static files (uploads) from the /uploads directory
app.use('/uploads', express.static('uploads'));  // Allow access to images in the 'uploads' folder

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
