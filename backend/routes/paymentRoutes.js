const express = require('express');
const {  verifyPayment } = require('../controller/paymentController');
const createOrder = require("../config/razorpay")

const router = express.Router();

router.post('/order', createOrder);
router.post('/verify', verifyPayment);

module.exports = router;