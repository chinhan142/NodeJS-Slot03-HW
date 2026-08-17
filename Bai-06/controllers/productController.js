const Product = require('../models/Product');

const getProducts = (req, res) => {
  const products = Product.getAll();
  return res.status(200).json(products);
};

const createProduct = (req, res) => {
  const { name, price, quantity } = req.body;
  if (!name || price === undefined || quantity === undefined) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ thông tin name, price, quantity' });
  }

  const newProduct = Product.create({ name, price, quantity });
  return res.status(201).json(newProduct);
};

module.exports = {
  getProducts,
  createProduct
};
