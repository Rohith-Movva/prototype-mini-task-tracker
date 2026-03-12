// backend/src/utils/initDb.js
const pool = require('../config/db');

const initializeDatabase = async () => {
    try {
        await pool.query(`

            DROP TABLE IF EXISTS tasks, users CASCADE;


            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                otp_code VARCHAR(6),
                otp_expires_at TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS tasks (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                completed BOOLEAN DEFAULT FALSE,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
            );

        `);
        console.log("Database tables checked/created successfully!");
    } catch (error) {
        console.error("Error creating tables:", error);
    }
};

module.exports = initializeDatabase;