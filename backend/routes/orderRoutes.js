const express = require('express');
const { addOrderItems, getUserOrders, getOrders, getOrderById } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.route('/user').get(protect, getUserOrders);
router.route('/:id').get(protect, getOrderById);

module.exports = router;
