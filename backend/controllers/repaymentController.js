const Loan = require('../models/Loan');
const Repayment = require('../models/Repayment');

// @desc    Record loan repayment
// @route   POST /api/repayments
// @access  Private
exports.createRepayment = async (req, res, next) => {
  try {
    const { loanId, amount, paymentMethod } = req.body;
    
    // Validate inputs
    if (!loanId || !amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Please provide loan ID, amount, and payment method'
      });
    }
    
    // Find loan
    const loan = await Loan.findById(loanId);
    
    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found'
      });
    }
    
    // Check if loan belongs to user
    if (loan.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to repay this loan'
      });
    }
    
    // Check if loan is already repaid
    if (loan.status === 'repaid') {
      return res.status(400).json({
        success: false,
        message: 'This loan has already been repaid'
      });
    }
    
    // Check if repayment amount matches total repayment
    if (parseFloat(amount) !== loan.totalRepayment) {
      return res.status(400).json({
        success: false,
        message: `Repayment amount must be exactly ₦${loan.totalRepayment.toLocaleString()}`
      });
    }
    
    // Create repayment record
    const repayment = await Repayment.create({
      loan: loanId,
      amount: parseFloat(amount),
      paymentMethod,
      status: 'completed',
      transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    });
    
    // Update loan status
    loan.status = 'repaid';
    await loan.save();
    
    res.status(201).json({
      success: true,
       repayment
    });
  } catch (error) {
    next(error);
  }
};