const products = require('../data/products');

function getProducts(req, res) {
  const { category } = req.query;

  if (category === undefined) {
    return res.json(products);
  }

  const filteredProducts = products.filter((product) => product.category === category);
  return res.json(filteredProducts);
}

function getProductById(req, res) {
  const id = Number(req.params.id);
  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
}

module.exports = { getProducts, getProductById };
