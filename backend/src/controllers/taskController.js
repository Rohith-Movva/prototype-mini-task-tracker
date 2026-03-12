// backend/src/controllers/taskController.js
const taskRepository = require('../repositories/taskRepository');

// Handler for getting all tasks
const getTasks = async (req, res) => {
    try {
        // Ask the repository for the data
        const tasks = await taskRepository.getAllTasks();
        
        // 200 means "OK - Here is your data"
        res.status(200).json(tasks); 
    } catch (error) {
        console.error("Error fetching tasks:", error);
        // 500 means "Internal Server Error - Something broke on our end"
        res.status(500).json({ message: "Failed to fetch tasks" });
    }
};

// Handler for creating a new task
const createTask = async (req, res) => {
    try {
        // Extract the data the user sent in the request body
        const { title, userId } = req.body;

        // Basic validation
        if (!title || !userId) {
            // 400 means "Bad Request - You forgot to send required data"
            return res.status(400).json({ message: "Title and userId are required" });
        }

        const newTask = await taskRepository.createTask(title, userId);
        
        // 201 means "Created - Your resource was successfully made"
        res.status(201).json(newTask);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ message: "Failed to create task" });
    }
};

module.exports = {
    getTasks,
    createTask
};