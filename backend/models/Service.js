const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  serviceType: { 
    type: String, 
    enum: ['birth', 'death', 'income', 'residence', 'marriage', 'caste', 'property', 'noc', 'other'],
    required: true 
  },
  applicantName: { type: String, required: true },
  fatherName: { type: String },
  motherName: { type: String },
  email: { type: String },
  phone: { type: String, required: true },
  address: { type: String },
  aadharNumber: { type: String },
  documents: [{ type: String }],
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  applicationId: { type: String, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  paymentStatus: { type: Boolean, default: false },
  paymentId: { type: String },
  amount: { type: Number },
  remarks: { type: String },
  appliedDate: { type: Date, default: Date.now },
  completedDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);