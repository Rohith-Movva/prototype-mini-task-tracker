// backend/src/utils/initDb.js
const pool = require('../config/db');

const initializeDatabase = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL
            );

            CREATE TABLE IF NOT EXISTS tasks (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                completed BOOLEAN DEFAULT FALSE,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
            );

            -- Insert a default user so our frontend has a user_id to link tasks to
            INSERT INTO users (id, name) 
            VALUES (1, 'Interview Candidate') 
            ON CONFLICT (id) DO NOTHING;
        `);
        console.log("Database tables checked/created successfully!");
    } catch (error) {
        console.error("Error creating tables:", error);
    }
};

module.exports = initializeDatabase;