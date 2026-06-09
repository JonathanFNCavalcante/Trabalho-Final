const request = require('supertest');
const app = require('../src/app');

jest.mock('pg', () => {
  const mPool = {
    query: jest.fn().mockResolvedValue({ rows: [], rowCount: 0 }),
  };
  return { Pool: jest.fn(() => mPool) };
});

describe('API Endpoints', () => {
  it('GET /health - deve retornar status 200', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });

  it('GET / - endpoint principal da API', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'API Funcionando');
  });
});
