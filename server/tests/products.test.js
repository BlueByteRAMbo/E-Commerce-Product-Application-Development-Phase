const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('../routes/products');

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);

// Mock the Product model for tests to avoid hitting the actual database
jest.mock('../models/Product', () => {
  return {
    find: jest.fn().mockResolvedValue([
      { _id: '1', name: 'Test Product', price: 10, stock: 5 }
    ]),
    findById: jest.fn(),
    distinct: jest.fn().mockResolvedValue(['Electronics', 'Books'])
  };
});

describe('Product API Endpoints', () => {
  it('GET /api/products - should return a list of products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].name).toBe('Test Product');
  });

  it('GET /api/products/categories - should return distinct categories', async () => {
    const res = await request(app).get('/api/products/categories');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body).toContain('Electronics');
  });

  it('POST /api/products - should fail without auth token', async () => {
    const res = await request(app).post('/api/products').send({
      name: 'New Product',
      price: 20
    });
    // Should return 401 Unauthorized because it lacks a token
    expect(res.statusCode).toEqual(401);
  });
});
