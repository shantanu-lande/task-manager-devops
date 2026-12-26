
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

const TASKS_FILE = path.join(__dirname, 'tasks.json');

app.locals.tasks = [];

const loadTasks = async () => {
  try {
    const data = await fs.readFile(TASKS_FILE, 'utf8');
    app.locals.tasks = JSON.parse(data);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Error loading tasks:', error);
    }
    app.locals.tasks = [];
  }
};

const saveTasks = async () => {
  try {
    await fs.writeFile(
      TASKS_FILE,
      JSON.stringify(app.locals.tasks, null, 2)
    );
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(app.locals.tasks);
});

// CREATE a task
app.post('/tasks', async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || title.trim().length === 0) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
      id: uuidv4(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    app.locals.tasks.push(newTask);
    await saveTasks();

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// UPDATE a task
app.patch('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const task = app.locals.tasks.find(t => t.id === id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const { title } = req.body;

    if (title !== undefined) {
      if (!title || title.trim().length === 0) {
        return res.status(400).json({ error: 'Title is required' });
      }
      task.title = title.trim();
    } else {
      task.completed = !task.completed;
    }

    await saveTasks();
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE a task
app.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const index = app.locals.tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    app.locals.tasks.splice(index, 1);
    await saveTasks();

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Start server only when this file is run directly
if (require.main === module) {
  loadTasks().then(() => {
    app.listen(PORT, () => {
      console.log(`Task Manager API running on port ${PORT}`);
    });
  });
}

module.exports = app;
