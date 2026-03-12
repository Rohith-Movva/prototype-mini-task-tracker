// backend/tests/taskController.test.js
const { getTasks } = require('../src/controllers/taskController');
const taskRepository = require('../src/repositories/taskRepository');

// INTERVIEW CONCEPT: Mocking. We fake the database repository so we don't accidentally 
// read/write real data during our test!
jest.mock('../src/repositories/taskRepository');

describe('Task Controller - getTasks', () => {
    
    it('should return a 200 status and an array of tasks', async () => {
        // 1. Arrange: Set up our fake data and fake Request/Response objects
        const fakeTasks = [{ id: 1, title: "Learn Testing", completed: false }];
        taskRepository.getAllTasks.mockResolvedValue(fakeTasks); // Tell our mock what to return

        const mockReq = {}; // We don't need any request data for a GET request
        const mockRes = {
            status: jest.fn().mockReturnThis(), // Fakes the res.status() function
            json: jest.fn()                     // Fakes the res.json() function
        };

        // 2. Act: Call the function we are actually testing
        await getTasks(mockReq, mockRes);

        // 3. Assert: Check if the controller did exactly what it was supposed to do
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith(fakeTasks);
    });

});