// backend/src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

/**
 * REGISTER: Creates a new user with a hashed password
 */
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await userRepository.getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newUser = await userRepository.createUser(name, email, hashedPassword);
        res.status(201).json({ message: "User registered successfully", user: newUser });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ message: "Server error during registration" });
    }
};

/**
 * LOGIN STEP 1: Verify password and generate OTP
 */
const loginStep1 = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // 1. Fetch user from DB
        const user = await userRepository.getUserByEmail(email);
        
        // --- THE GUARD CLAUSE: Prevents crash if user is undefined ---
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 2. Compare hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 3. Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 5 * 60000); // 5 mins expiration

        // 4. Save OTP to DB
        await userRepository.updateOTP(email, otp, expiresAt);

        // DEMO LOG: This is where you find your code to log in!
        console.log(`\n*****************************************`);
        console.log(`--- [DEMO OTP FOR ${email}]: ${otp} ---`);
        console.log(`*****************************************\n`);

        res.json({ message: "OTP_SENT", email });

    } catch (error) {
        console.error("Login Step 1 Error:", error);
        res.status(500).json({ message: "Server error during login" });
    }
};

/**
 * LOGIN STEP 2: Verify OTP and issue JWT
 */
const loginStep2 = async (req, res) => {
    try {
        const { email, otp } = req.body;
        
        // Verify OTP code and check expiration in one query
        const user = await userRepository.verifyOTP(email, otp);

        if (!user) {
            return res.status(401).json({ message: "Invalid or expired OTP" });
        }

        // Clear the OTP from DB so it can't be reused (One-Time use!)
        await userRepository.updateOTP(email, null, null);

        // Generate the "VIP Wristband" (JWT)
        const token = jwt.sign(
            { userId: user.id, email: user.email }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ token });

    } catch (error) {
        console.error("Login Step 2 Error:", error);
        res.status(500).json({ message: "Server error during verification" });
    }
};

/**
 * GET CURRENT USER: Used by the frontend to stay logged in on refresh
 */
const getCurrentUser = async (req, res) => {
    try {
        // req.user is populated by our authMiddleware
        const user = await userRepository.getUserByEmail(req.user.email);
        
        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({ 
            id: user.id, 
            name: user.name, 
            email: user.email 
        });
    } catch (error) {
        res.status(500).json({ message: "Server error fetching user" });
    }
};

module.exports = { 
    register, 
    loginStep1, 
    loginStep2, 
    getCurrentUser 
};