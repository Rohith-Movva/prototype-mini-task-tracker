// backend/src/routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// When a GET request hits the root of this router, run getTasks
router.get('/', taskController.getTasks);

// When a POST request hits the root of this router, run createTask
router.post('/', taskController.createTask);

module.exports = router;