// Lab 10: health test. Runs without a database — it imports the Express app
// from app.js, not server.js (which connects to MongoDB and listens).
//   npm test

const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
  const res = await request(app).get('/api/health');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});
