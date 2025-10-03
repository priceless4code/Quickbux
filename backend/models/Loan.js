const mongoose = require('mongoose');

const LoanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Loan amount is required'],
    min: [1000, 'Minimum loan amount is ₦1,000'],
    max: [50000, 'Maximum loan amount is ₦50,000']
  },
  interest: {
    type: Number,
    default: 0.1 // 10% flat interest
  },
  totalRepayment: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'repaid'],
    default: 'pending'
  },
  repaymentDate: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate total repayment before saving
LoanSchema.pre('save', function(next) {
  if (this.isNew) {
    this.totalRepayment = this.amount + (this.amount * this.interest);
    // Set repayment date to 30 days from now
    this.repaymentDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
  next();
});

module.exports = mongoose.model('Loan', LoanSchema);