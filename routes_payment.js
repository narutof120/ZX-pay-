// routes/payment.js
const express = require('express');
const router = express.Router();
const { createOrder, getPaymentStatus, getPaymentHistory, createOrderValidation } = require('./controllers_paymentController.js');
const { authenticate, blockIfBanned } = require('./middleware_auth.js');
const { paymentLimiter } = require('./middleware_rateLimiter.js');

router.use(authenticate, blockIfBanned);

router.post('/create-order', paymentLimiter, createOrderValidation, createOrder);
router.get('/status/:orderId', getPaymentStatus);
router.get('/history', getPaymentHistory);

module.exports = router;
