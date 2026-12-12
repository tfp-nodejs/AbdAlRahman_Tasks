const express = require('express');
const productsRouter = require('./routes/products.routes');
const logRequest = require('./middleware/logRequest');

const app = express();
const port = 3000;

app.use(logRequest);
app.use('/products', productsRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (error instanceof URIError) {
    return res.status(400).json({ message: 'Invalid URL encoding' });
  }

  return res.status(500).json({ message: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Products API is running at http://localhost:${port}`);
});
