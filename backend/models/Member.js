const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['Sarpanch', 'Up-Sarpanch', 'Member', 'Secretary'],
    required: true 
  },
  phone: { type: String },
  email: { type: String },
  image: { type: String },
  ward: { type: String },
  party: { type: String },
  education: { type: String },
  joiningDate: { type: Date },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);