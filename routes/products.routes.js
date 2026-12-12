const express = require('express');
const { getProducts, getProductById } = require('../controllers/products.controller');
const validateProductId = require('../middleware/validateProductId');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', validateProductId, getProductById);

module.exports = router;
