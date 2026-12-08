// routes/storePublic.js - Store Portal (public, no auth) — powers store.html
const express = require('express');
const router = express.Router();
const ctrl = require('./controllers_storePublicController.js');
const { paymentLimiter } = require('./middleware_rateLimiter.js');

router.get('/order/:orderId/status', ctrl.getOrderStatus);
router.get('/:storeId/product/:productId', ctrl.getProductPublic);
router.post('/:storeId/product/:productId/purchase', paymentLimiter, ctrl.initiatePurchase);
router.get('/:storeId', ctrl.getStorePublic);

module.exports = router;
