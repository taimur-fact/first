const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: String,
    category: { type: String, enum: ['food', 'medicine', 'accessory'] },
    description: String,
    price: Number,
    stock: Number,
    imageUrl: String,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
