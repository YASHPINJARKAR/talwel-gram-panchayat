const mongoose = require('mongoose');

const taxSchema = new mongoose.Schema({
  taxType: { 
    type: String, 
    enum: ['property', 'water', 'house', 'garbage', 'professional', 'light', 'sanitation', 'development'],
    required: true 
  },
  ownerName: { type: String, required: true },
  propertyId: { type: String, required: true },
  propertyAddress: { type: String },
  amount: { type: Number, required: true },
  dueDate: { type: Date },
  paymentDate: { type: Date },
  paymentMethod: { 
    type: String, 
    enum: ['cash', 'online', 'cheque', 'razorpay', 'phonepe'] 
  },
  transactionId: { type: String, unique: true },
  status: { 
    type: String, 
    enum: ['paid', 'pending', 'overdue'],
    default: 'pending'
  },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  receiptNumber: { type: String },
  financialYear: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Tax', taxSchema);