const express = require('express');
const router = express.Router();
const { getMe, deleteOwnAccount, getMyTasks, updateMe, allUsers, updatePassword, changeProfilePicture } = require('../controllers/UserController');
const authenticateUser = require('../middlewares/authenticateUser');

router.get('/me', authenticateUser, getMe);
router.get('/all', authenticateUser, allUsers);
router.delete('/me', authenticateUser, deleteOwnAccount);
router.get('/me/tasks', authenticateUser, getMyTasks);
router.put('/me/profile/change', authenticateUser, changeProfilePicture);
router.put('/me/password/update', authenticateUser, updatePassword);
router.put('/me/update', authenticateUser, updateMe);

module.exports = router;
