const db = require('../knex');

// Get all tasks for current user
exports.getAllProducts = async (req, res) => {
    const user_id = req.user.id;

    const { status } = req.query;

    try {
        const query = db('products').where({ user_id });

        // if (status) query.andWhere('status', status);

        query.orderBy('id', 'asc')

        const products = await query;

        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

// Get single task by ID
exports.getTaskById = async (req, res) => {
    const user_id = req.user.id;
    const { id } = req.params;

    try {
        const task = await db('tasks').where({ id, user_id });

        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch task' });
    }
};

// Create new task
exports.createTask = async (req, res) => {
    try {
        const { task_name } = req.body;
        const user_id = req.user.id;

        const [newTask] = await db('tasks')
            .insert({ task_name, user_id })
            .returning('*');
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ error: 'Could not create task' });
    }
};

// Update Task Name
exports.updateTaskName = async (req, res) => {
    const user_id = req.user.id;
    const { id } = req.params;
    const { task_name, status } = req.body;

    try {
        const task = await db('tasks').where({ id, user_id });

        if (!task) return res.status(404).json({ error: 'Task not found' });

        const [updatedTask] = await db('tasks')
            .where({ id })
            .update({ task_name, status: status})
            .returning('*');

        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: 'Could not update task' });
    }
};

// Update Tasks Status
exports.updateTaskStatus = async (req, res) => {
    const user_id = req.user.id;
    const { ids, status } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: 'ids must be a non-empty array' });
    }

    try {
        const tasks = await db('tasks')
            .whereIn('id', ids)
            .andWhere({ user_id });

        if (tasks.length === 0) {
            return res.status(404).json({ error: 'No matching tasks found for this user' });
        }

        const updatedTasks = await db('tasks')
            .whereIn('id', ids)
            .andWhere({ user_id })
            .update({ status })
            .returning('*');

        res.json(updatedTasks);
    } catch (error) {
        res.status(500).json({ error: 'Could not update tasks' });
        console.error(error.message);
    }
};

// Delete task
exports.deleteTasks = async (req, res) => {
    const user_id = req.user.id;
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: 'ids must be a non-empty array' });
    }

    try {
        const tasks = await db('tasks')
            .whereIn('id', ids)
            .andWhere({ user_id })

        if (tasks.length === 0) {
            return res.status(404).json({ error: 'No matching tasks found for this user' });
        }

        await db('tasks').whereIn('id', ids).andWhere({ user_id }).del();

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
