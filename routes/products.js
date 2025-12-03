const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const productsPath = path.join(__dirname, '..', 'data', 'products.json');
const categoriesPath = path.join(__dirname, '..', 'data', 'categories.json');

function readProducts() {
  return JSON.parse(fs.readFileSync(productsPath, 'utf8'));
}
function writeProducts(data) {
  fs.writeFileSync(productsPath, JSON.stringify(data, null, 2), 'utf8');
}
function readCategories() {
  return JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
}

// GET all / filter
router.get('/', (req, res) => {
  let products = readProducts();
  const { category, q } = req.query;

  if (category) {
    products = products.filter(p => p.categoryId === Number(category));
  }

  if (q) {
    products = products.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase())
    );
  }

  res.json(products);
});

// GET by ID
router.get('/:id', (req, res) => {
  const products = readProducts();
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json(product);
});

// POST
router.post('/', (req, res) => {
  const products = readProducts();
  const categories = readCategories();

  const { name, price, categoryId, stock } = req.body;

  if (!name || price == null || categoryId == null) {
    return res.status(400).json({ error: "name, price, categoryId needed" });
  }

  const categoryExists = categories.some(c => c.id === Number(categoryId));
  if (!categoryExists) {
    return res.status(400).json({ error: "Invalid categoryId" });
  }

  const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;

  const newProduct = {
    id: newId,
    name,
    price,
    categoryId: Number(categoryId),
    stock: Number(stock) || 0
  };

  products.push(newProduct);
  writeProducts(products);

  res.status(201).json(newProduct);
});

// PUT
router.put('/:id', (req, res) => {
  const products = readProducts();
  const categories = readCategories();
  const id = Number(req.params.id);

  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  const { name, price, categoryId, stock } = req.body;
  if (!name || price == null || categoryId == null) {
    return res.status(400).json({ error: "name, price, categoryId needed" });
  }

  const categoryExists = categories.some(c => c.id === Number(categoryId));
  if (!categoryExists) {
    return res.status(400).json({ error: "Invalid categoryId" });
  }

  products[index] = {
    ...products[index],
    name,
    price,
    categoryId: Number(categoryId),
    stock: Number(stock) || 0
  };

  writeProducts(products);
  res.json(products[index]);
});

// DELETE
router.delete('/:id', (req, res) => {
  const products = readProducts();
  const id = Number(req.params.id);

  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  const removed = products.splice(index, 1);
  writeProducts(products);

  res.json({ message: "Product deleted", removed });
});

module.exports = router;
