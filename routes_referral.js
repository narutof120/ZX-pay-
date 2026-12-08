// routes/referral.js
const express = require('express');
const router  = express.Router();
const ctrl    = require('./controllers_referralController.js');
const { authenticate, blockIfBanned } = require('./middleware_auth.js');

router.use(authenticate, blockIfBanned);

router.get('/my', ctrl.getMyReferral);

module.exports = router;
