'use strict';

const request = require('supertest');
const app = require('../index');
const productsRouter = require('../routes/products');

afterEach(() => {
  productsRouter._reset();
});

describe('GET /api/products', () => {
  it('returns an empty array initially', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /api/products', () => {
  it('creates a product and returns 201', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Widget', code: 'ABC123', description: 'A widget' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Widget', code: 'ABC123', description: 'A widget' });
    expect(typeof res.body.id).toBe('number');
  });

  it('returns 400 when name is missing', async () => {
    const res = await request(app).post('/api/products').send({ code: 'ABC123' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when code is missing', async () => {
    const res = await request(app).post('/api/products').send({ name: 'Widget' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

describe('GET /api/products/:id', () => {
  it('returns a product by id', async () => {
    const created = await request(app)
      .post('/api/products')
      .send({ name: 'Gadget', code: 'XYZ999' });
    const res = await request(app).get(`/api/products/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: 'Gadget', code: 'XYZ999' });
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/products/9999');
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/products/:id', () => {
  it('deletes a product and returns 204', async () => {
    const created = await request(app)
      .post('/api/products')
      .send({ name: 'ToDelete', code: 'DEL001' });
    const res = await request(app).delete(`/api/products/${created.body.id}`);
    expect(res.status).toBe(204);
  });

  it('returns 404 when deleting unknown id', async () => {
    const res = await request(app).delete('/api/products/9999');
    expect(res.status).toBe(404);
  });
});

describe('GET /', () => {
  it('serves the HTML page', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
  });
});
