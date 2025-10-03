const mongoose = require('mongoose');

const RepaymentSchema = new mongoose.Schema({
  loan: {
    type: mongoose.Schema.ObjectId,
    ref: 'Loan',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Repayment amount is required']
  },
  paymentMethod: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['bank_transfer', 'mobile_money', 'cash']
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  paymentDate: {
    type: Date,
    default: Date.now
  },
  transactionId: {
    type: String,
    unique: true
  }
});

module.exports = mongoose.model('Repayment', RepaymentSchema);