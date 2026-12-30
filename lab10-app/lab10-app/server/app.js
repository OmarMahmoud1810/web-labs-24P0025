// Lab app backend — the Express app, without starting a server or a database.
// server.js imports this file, connects to MongoDB and calls listen().
// app.test.js imports this file to test /api/health without a database.

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// The React app is usually on another origin in production, so the backend
// allows it with CORS. Locally (same laptop, Vite proxy) any origin is fine.
if (process.env.CLIENT_URL) {
  app.use(cors({ origin: process.env.CLIENT_URL }));
} else {
  app.use(cors());
}

app.use(express.json());

// Health check for Docker, Railway and CI. It answers without touching the
// database, so it stays before the routes below (which need MongoDB).
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ---- Todos ----
const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});
const Todo = mongoose.model('Todo', todoSchema);

app.get('/api/todos', async (req, res, next) => {
  try {
    res.json(await Todo.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

app.post('/api/todos', async (req, res, next) => {
  try {
    if (!req.body.title) return res.status(400).json({ message: 'Title is required.' });
    res.status(201).json(await Todo.create({ title: req.body.title }));
  } catch (err) { next(err); }
});

app.patch('/api/todos/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id, { done: req.body.done }, { new: true },
    );
    if (!todo) return res.status(404).json({ message: 'Todo not found.' });
    res.json(todo);
  } catch (err) { next(err); }
});

app.delete('/api/todos/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found.' });
    res.json({ message: 'Deleted.' });
  } catch (err) { next(err); }
});

app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));

// ---- Errors: every error thrown in a route becomes { message } ----
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

module.exports = app;
