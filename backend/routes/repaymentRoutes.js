const express = require('express');
const { protect } = require('../middleware/auth');
const { createRepayment } = require('../controllers/repaymentController');

const router = express.Router();

router.route('/').post(protect, createRepayment);

module.exports = router;