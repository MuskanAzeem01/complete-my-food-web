
const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    payment: { type: String, required: true }
  },

  items: [{
    id: String,
    name: String,
    category: String,
    price: Number,
    image: String,
    quantity: Number,
    qty: Number
  }],

  total: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: [
      'Order received',
      'Preparing',
      'Ready for Delivery',
      'Out for Delivery',
      'Delivered',
      'Cancelled'
    ],
    default: 'Order received'
  },

  date: {
    type: String,
    default: () => new Date().toLocaleString()
  }

}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)
