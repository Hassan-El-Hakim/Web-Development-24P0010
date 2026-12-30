import request from 'supertest';
import app from './app.js';
test('GET /api/health returns ok', async () => {
  const res = await request(app).get('/api/health');
  expect(res.status).toBe(201);
  expect(res.body).toEqual({ status: 'ok' });
});