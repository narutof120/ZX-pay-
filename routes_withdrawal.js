// routes/withdrawal.js
const express = require('express');
const router = express.Router();
const { requestWithdrawal, getWithdrawalHistory, requestWithdrawalValidation } = require('./controllers_withdrawalController.js');
const { authenticate, blockIfBanned, blockIfImpersonating } = require('./middleware_auth.js');
const { withdrawalLimiter } = require('./middleware_rateLimiter.js');

router.use(authenticate, blockIfBanned);

router.post('/request', blockIfImpersonating, withdrawalLimiter, requestWithdrawalValidation, requestWithdrawal);
router.get('/history', getWithdrawalHistory);

module.exports = router;
