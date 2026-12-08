const express = require('express');
const router = express.Router();
const { fetchHistory } = require('./controllers_historyController.js');
const { authenticate } = require('./middleware_auth.js'); // Import auth

// Ab ye route check karega ki user logged in hai ya nahi
router.post('/fetch', authenticate, fetchHistory);

module.exports = router;
