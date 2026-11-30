
const Order = require('../models/models-Order')

// Create new order
const createOrder = async (req, res) => {
    try {
        const { id, customer, items, total } = req.body

        if (!id || !customer?.name || !customer?.phone ||
            !customer?.address || !items?.length || total == null) {
            return res.status(400).json({
                message: 'Please provide all order details'
            })
        }

        const newOrder = await Order.create({
            id,
            user: req.user._id,
            customer,
            items,
            total,
            status: 'Order received'
        })

        res.status(201).json(newOrder)

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

// Get order by ID (only owner's order)
const getOrder = async (req, res) => {
    try {
        const order = await Order.findOne({
            id: req.params.id,
            user: req.user._id
        })

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            })
        }

        res.status(200).json(order)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Admin: Get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json(orders)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Admin: Update order status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body

        const allowedStatuses = [
            'Order received',
            'Preparing',
            'Ready for Delivery',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            })
        }

        const order = await Order.findOneAndUpdate(
            { id: req.params.id },
            { status },
            { new: true, runValidators: true }
        )

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            })
        }

        res.status(200).json({
            message: 'Order status updated successfully',
            order
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    createOrder,
    getOrder,
    getAllOrders,
    updateOrderStatus
}
