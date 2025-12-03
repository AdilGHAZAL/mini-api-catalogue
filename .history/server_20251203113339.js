const express = require('express');
const bodyParser = require('body-parser');

const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Routes
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

// Middleware 404
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Middleware erreurs
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
