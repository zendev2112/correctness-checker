// app.test.js
// Jest tests for safety and liveness properties

const request = require('supertest');
let app;

beforeAll(() => {
  app = require('./app');
});

describe('Safety property', () => {
  test('should set temperature below max', async () => {
    const res = await request(app).get('/set_temp?value=150');
    expect(res.statusCode).toBe(200);
    expect(res.body.temperature).toBe(150);
  });

  test('should fail to set temperature above max', async () => {
    const res = await request(app).get('/set_temp?value=250');
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/Safety violation/);
  });
});

describe('Liveness property', () => {
  test('should eventually reach target temperature', async () => {
    const res = await request(app).get('/heat_to?target=100');
    expect(res.statusCode).toBe(200);
    expect(res.body.temperature).toBeGreaterThanOrEqual(100);
  });

  test('should fail if target exceeds max', async () => {
    const res = await request(app).get('/heat_to?target=250');
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/exceeds max temp/);
  });
});
