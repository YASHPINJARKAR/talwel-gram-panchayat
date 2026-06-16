const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String },
  issueType: { 
    type: String, 
    enum: ['Road Damage', 'Water Leakage', 'Garbage Issue', 'Streetlight Not Working', 'Water Problem', 'Electricity Issue', 'Infrastructure Issue', 'Other'],
    required: true 
  },
  description: { type: String, required: true },
  address: { type: String },
  images: [{ type: String }],
  status: { 
    type: String, 
    enum: ['pending', 'in-progress', 'resolved', 'rejected'],
    default: 'pending'
  },
  trackingId: { type: String, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedTo: { type: String },
  remarks: [{ 
    text: String,
    by: String,
    date: { type: Date, default: Date.now }
  }],
  resolvedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);