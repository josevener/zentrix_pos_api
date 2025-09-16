const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Define storage options for Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads'; // Local folder for uploaded images

        // Create the directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        cb(null, uploadDir);  // Save the file in the 'uploads' folder
    },
    filename: (req, file, cb) => {
        // Create a unique filename by appending the timestamp
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);  // Use the unique filename
    }
});

// Set the file upload limits and accepted file types
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
    fileFilter: (req, file, cb) => {
        // Only allow image files (JPEG, PNG, GIF, etc.)
        const allowedTypes = /jpg|jpeg|png|gif/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            return cb(new Error('Only image files are allowed'), false);
        }
    }
});

module.exports = upload;
