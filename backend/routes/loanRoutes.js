const express = require('express');
const { protect } = require('../middleware/auth');
const { getLoans, createLoan } = require('../controllers/loanController');

const router = express.Router();

router.route('/').get(protect, getLoans).post(protect, createLoan);

module.exports = router;