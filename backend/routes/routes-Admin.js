
const express = require('express');
const router = express.Router();

const { getDashboardStats } = require('../controllers/controllers-Admin');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/stats', (req, res, next) => {
    console.log('ADMIN STATS ROUTE HIT');
    next();
}, protect, adminOnly, getDashboardStats);

module.exports = router;
