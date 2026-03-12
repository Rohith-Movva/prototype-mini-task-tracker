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

// backend/src/controllers/taskController.js (Snippet)

const createTask = async (req, res) => {
    try {
        const { title } = req.body; // We no longer trust the user to send their own ID!
        
        // Grab the ID securely from the decoded JWT token that the Bouncer attached
        const userId = req.user.userId; 

        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }

        const newTask = await taskRepository.createTask(title, userId);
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