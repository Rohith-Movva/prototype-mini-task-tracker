// backend/src/repositories/userRepository.js
const pool = require('../config/db');

const createUser = async (name, email, hashedPassword) => {
    const result = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashedPassword]
    );
    return result.rows[0];
};

const getUserByEmail = async (email) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );
    return result.rows[0];
};

const updateOTP = async (email, otp, expiresAt) => {
    await pool.query(
        'UPDATE users SET otp_code = $1, otp_expires_at = $2 WHERE email = $3',
        [otp, expiresAt, email]
    );
};

const verifyOTP = async (email, otp) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1 AND otp_code = $2 AND otp_expires_at > NOW()',
        [email, otp]
    );
    return result.rows[0];
};  

module.exports = { createUser, getUserByEmail, updateOTP, verifyOTP };