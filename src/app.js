const express = require('express');
const cors = require('cors');

function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  let tasks = [];
  let nextId = 1;

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.get('/api/tasks', (req, res) => res.json(tasks));

  app.post('/api/tasks', (req, res) => {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    if (!title) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    return res.status(201).json(task);
  });

  app.patch('/api/tasks/:id/toggle', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    task.done = !task.done;
    return res.json(task);
  });

  app.delete('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!tasks.some((t) => t.id === id)) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    tasks = tasks.filter((t) => t.id !== id);
    return res.status(204).end();
  });

  return app;
}

module.exports = createApp;
