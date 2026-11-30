const express = require('express');
const router = express.Router();

const {
    getFoods,
    addFood,
    updateFood,
    deleteFood
} = require('../controllers/controllers-Food');

const { protect, adminOnly } = require('../middleware/auth');

// Public route
router.get('/', getFoods);

// Admin-only routes
router.post('/', protect, adminOnly, addFood);
router.put('/:id', protect, adminOnly, updateFood);
router.delete('/:id', protect, adminOnly, deleteFood);

module.exports = router;