// Express REST API

const express = require('express');
const path = require('path');
const { loadTasks, saveTasks } = require('./storage');
const { addTask, listTasks, completeTask, deleteTask } = require('./tasks');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// GET /tasks
app.get('/tasks', (req, res) => {
  res.json(listTasks(loadTasks()));
});

// POST /tasks  { title: string }
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  const updated = addTask(loadTasks(), title);
  saveTasks(updated);
  res.status(201).json(updated[updated.length - 1]);
});

// PATCH /tasks/:id/done
app.patch('/tasks/:id/done', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const updated = completeTask(loadTasks(), id);
  saveTasks(updated);
  res.json(updated.find(t => t.id === id) || {});
});

// DELETE /tasks/:id
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const updated = deleteTask(loadTasks(), id);
  saveTasks(updated);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Todo server running on http://localhost:${PORT}`));

module.exports = app;
