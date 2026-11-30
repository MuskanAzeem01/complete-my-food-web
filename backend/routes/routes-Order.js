
const express = require('express')
const router = express.Router()

const {
    createOrder,
    getOrder,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/controllers-Order')

const { protect, adminOnly } = require('../middleware/auth')

// Admin routes
router.get('/admin/all', protect, adminOnly, getAllOrders)
router.put('/admin/:id/status', protect, adminOnly, updateOrderStatus)

// Customer routes
router.post('/', protect, createOrder)
router.get('/:id', protect, getOrder)

module.exports = router
