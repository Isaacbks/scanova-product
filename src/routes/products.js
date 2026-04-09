'use strict';

const express = require('express');
const router = express.Router();

let products = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.json(products);
});

router.post('/', (req, res) => {
  const { name, description, code } = req.body;
  if (!name || !code) {
    return res.status(400).json({ error: 'name and code are required' });
  }
  const product = { id: nextId++, name, description: description || '', code };
  products.push(product);
  res.status(201).json(product);
});

router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id, 10));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

router.delete('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id, 10));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  products.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
module.exports._reset = () => {
  products = [];
  nextId = 1;
};
