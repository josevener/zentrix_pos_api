const express = require('express');
const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTaskName,
    updateTaskStatus,
    deleteTasks
} = require('../controllers/TaskController');
const authenticateUser = require('../middlewares/authenticateUser');

const router = express.Router();

router.get('/', authenticateUser, getAllTasks);
router.get('/:id', authenticateUser,  getTaskById);
router.post('/', authenticateUser, createTask);
router.put('/update-status', authenticateUser, updateTaskStatus);
router.put('/:id', authenticateUser, updateTaskName);
router.delete('/delete-tasks', authenticateUser, deleteTasks);

module.exports = router;
