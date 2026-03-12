// backend/src/repositories/taskRepository.js
const pool = require('../config/db');

const getAllTasks = async () => {
    const result = await pool.query(`
        SELECT tasks.id, tasks.title, tasks.completed, users.name as assigned_to
        FROM tasks
        LEFT JOIN users ON tasks.user_id = users.id
        ORDER BY tasks.id ASC
    `);
    return result.rows; // Returns the actual data from PostgreSQL
};

const createTask = async (title, userId) => {
    // Parameterized query to prevent SQL injection!
    const result = await pool.query(
        'INSERT INTO tasks (title, user_id) VALUES ($1, $2) RETURNING *',
        [title, userId]
    );
    return result.rows[0];
};

module.exports = {
    getAllTasks,
    createTask
};