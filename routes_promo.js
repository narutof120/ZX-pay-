// routes/promo.js
const express = require('express');
const router  = express.Router();
const ctrl    = require('./controllers_promoController.js');
const { authenticate, blockIfBanned } = require('./middleware_auth.js');
const { paymentLimiter } = require('./middleware_rateLimiter.js');

router.use(authenticate, blockIfBanned);

router.post('/apply', paymentLimiter, ctrl.applyPromoValidation, ctrl.applyPromo);

module.exports = router;
