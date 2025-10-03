const Loan = require('../models/Loan');

// @desc    Get all loans for a user
// @route   GET /api/loans
// @access  Private
exports.getLoans = async (req, res, next) => {
  try {
    const loans = await Loan.find({ user: req.user.id }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: loans.length,
       loans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new loan request
// @route   POST /api/loans
// @access  Private
exports.createLoan = async (req, res, next) => {
  try {
    const { amount } = req.body;
    
    // Validate amount
    if (!amount || amount < 1000 || amount > 50000) {
      return res.status(400).json({
        success: false,
        message: 'Loan amount must be between ₦1,000 and ₦50,000'
      });
    }
    
    // Check if user has an active loan
    const activeLoan = await Loan.findOne({ 
      user: req.user.id, 
      status: { $in: ['pending', 'approved'] } 
    });
    
    if (activeLoan) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active loan. Please repay it before requesting a new one.'
      });
    }
    
    // Create loan
    const loan = await Loan.create({
      user: req.user.id,
      amount: parseFloat(amount)
    });
    
    res.status(201).json({
      success: true,
      data: loan
    });
  } catch (error) {
    next(error);
  }
};