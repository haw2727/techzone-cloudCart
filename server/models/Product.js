const mongoose = require('mongoose');

/**
 * Product schema for TechZone electronics e-commerce.
 */
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      default: '',
    },
    sku: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        'Smartphones',
        'Laptops',
        'Tablets',
        'Audio',
        'Gaming',
        'Cameras',
        'TVs & Displays',
        'Accessories',
        'Networking',
        'Storage',
      ],
      default: 'Accessories',
    },
    specs: {
      type: Map,
      of: String,
      default: {},
    },
    warranty: {
      type: String,
      default: '1 Year',
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
