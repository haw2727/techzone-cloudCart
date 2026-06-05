const express = require('express');
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  submitPaymentProof,
} = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/', auth, createOrder);
router.get('/', auth, getOrders);
router.put('/:id/status', auth, adminAuth, updateOrderStatus);
router.put('/:id/payment', auth, upload.single('receipt'), submitPaymentProof);

module.exports = router;
