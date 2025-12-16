const express = require('express');
const { createOrder, getUserOrders, getAllOrders } = require('../controller/orderController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/create', auth, createOrder);
router.get('/my-orders', auth, getUserOrders);
router.get('/all-orders', adminAuth, getAllOrders);

module.exports = router;