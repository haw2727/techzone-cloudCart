const Order = require('../models/Order');

/**
 * POST /api/orders  (auth)
 * Creates a new order for the authenticated user; returns 201.
 */
const createOrder = async (req, res, next) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user._id });
    await order.populate('items.product');
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/orders  (auth)
 * Admin: returns all orders with user + product details.
 * Regular user: returns only their own orders.
 */
const getOrders = async (req, res, next) => {
  try {
    let orders;
    if (req.user.isAdmin) {
      orders = await Order.find().populate('user', '-password').populate('items.product');
    } else {
      orders = await Order.find({ user: req.user._id }).populate('items.product');
    }
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/orders/:id/status  (admin)
 * Updates the status of an order; 404 if not found.
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
      .populate('user', '-password')
      .populate('items.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/orders/:id/payment  (auth, upload)
 * Submits payment proof for an order.
 * Only the order owner may submit; 403 otherwise.
 */
const submitPaymentProof = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    order.paymentProof = req.file
      ? req.file.path.replace(/\\/g, '/').replace(/^.*uploads\//, 'uploads/')
      : req.body.paymentProof;
    order.transactionNumber = req.body.transactionNumber;
    await order.save();
    await order.populate('items.product');

    res.json(order);
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getOrders, updateOrderStatus, submitPaymentProof };
