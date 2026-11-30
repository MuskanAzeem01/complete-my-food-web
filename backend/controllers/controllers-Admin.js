
const Order = require('../models/models-Order');
const User = require('../models/models-User');
const Food = require('../models/models-Food');

// Get Admin Dashboard Statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();

        const totalUsers = await User.countDocuments({
            role: 'user'
        });

        const totalFoods = await Food.countDocuments();

        const revenueResult = await Order.aggregate([
            {
                $match: {
                    status: 'Delivered'
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$total' }
                }
            }
        ]);

        const totalRevenue = revenueResult.length > 0
            ? revenueResult[0].totalRevenue
            : 0;

        res.status(200).json({
            totalOrders,
            totalUsers,
            totalFoods,
            totalRevenue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};
