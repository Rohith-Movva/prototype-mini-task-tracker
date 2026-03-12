// backend/src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticateToken = require('../middlewares/authMiddleware'); 

router.post('/register', authController.register);
router.post('/login-step1', authController.loginStep1);
router.post('/login-step2', authController.loginStep2);

router.get('/me', authenticateToken, authController.getCurrentUser);

module.exports = router;