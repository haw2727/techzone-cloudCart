const Product = require('../models/Product');

/**
 * GET /api/products
 * Supports ?search= and ?category= query params.
 * Uses .lean() so specs Map is serialised as a plain object by Mongoose.
 */
const getProducts = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) {
      const re = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [{ name: re }, { brand: re }, { description: re }];
    }
    const products = await Product.find(filter).lean();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/:id
 */
const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/products  (admin)
 */
const createProduct = async (req, res, next) => {
  try {
    const doc  = await new Product(req.body).save();
    const plain = await Product.findById(doc._id).lean();
    res.status(201).json(plain);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message: msg });
    }
    next(err);
  }
};

/**
 * PUT /api/products/:id  (admin)
 */
const updateProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    const plain = await Product.findById(req.params.id).lean();
    if (!plain) return res.status(404).json({ message: 'Product not found' });
    res.json(plain);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message: msg });
    }
    next(err);
  }
};

/**
 * DELETE /api/products/:id  (admin)
 */
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
