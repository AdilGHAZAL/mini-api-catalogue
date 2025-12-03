const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '..', 'data', 'categories.json');

function readData() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
}

// GET all
router.get('/', (req, res) => {
  res.json(readData());
});

// GET by ID
router.get('/:id', (req, res) => {
  const categories = readData();
  const id = Number(req.params.id);
  const cat = categories.find(c => c.id === id);
  if (!cat) return res.status(404).json({ error: "Category not found" });
  res.json(cat);
});

// POST
router.post('/', (req, res) => {
  const categories = readData();
  const { name, description } = req.body;

  if (!name) return res.status(400).json({ error: "Name is required" });

  const newId = categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 1;
  const newCat = { id: newId, name, description: description || "" };

  categories.push(newCat);
  writeData(categories);

  res.status(201).json(newCat);
});

// PUT
router.put('/:id', (req, res) => {
  const categories = readData();
  const id = Number(req.params.id);
  const { name, description } = req.body;

  const index = categories.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ error: "Category not found" });

  if (!name) return res.status(400).json({ error: "Name is required" });

  categories[index] = { ...categories[index], name, description };
  writeData(categories);

  res.json(categories[index]);
});

// DELETE
router.delete('/:id', (req, res) => {
  const categories = readData();
  const id = Number(req.params.id);

  const index = categories.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ error: "Category not found" });

  const removed = categories.splice(index, 1);
  writeData(categories);

  res.json({ message: "Category deleted", removed });
});

module.exports = router;
