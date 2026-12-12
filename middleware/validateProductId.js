function validateProductId(req, res, next) {
  const { id } = req.params;

  if (!/^0*[1-9][0-9]*$/.test(id)) {
    return res.status(400).json({ message: 'Product ID must be a positive integer' });
  }

  next();
}

module.exports = validateProductId;
