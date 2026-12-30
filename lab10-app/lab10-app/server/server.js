// Lab app backend — entry point: connects to MongoDB and starts the server.
// The Express app itself lives in app.js, so tests can import it without
// starting a server or a database.

require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

// Lab 10: the port and the database URL come from the environment, never
// hard-coded. Railway injects PORT; locally it falls back to 5000.
// The host is always 0.0.0.0: inside a container, 127.0.0.1 would make the
// app unreachable from outside the container.
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('MONGO_URI is not set. Locally, copy .env.example to .env and set it. On Railway, set MONGO_URI in the Variables tab.');
  process.exit(1);
}

async function start() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB.');
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Listening on ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Could not start the server:', err.message);
  process.exit(1);
});
