const express = require('express');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/taskRoutes');
const initializeDatabase = require('./utils/initDb');
const authRoutes = require('./routes/authRoutes');


const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/api/data', (req, res) => {
  res.status(200).json({ message: 'Hello from the backend!' });
});

initializeDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running smoothly on http://localhost:${PORT}`);
    });
});
