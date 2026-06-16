const mongoose = require('mongoose');

const smartDeviceSchema = new mongoose.Schema({
  deviceType: { 
    type: String, 
    enum: ['cctv', 'dustbin', 'waterTank', 'streetlight', 'solar'],
    required: true 
  },
  name: { type: String, required: true },
  location: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
  status: { 
    type: String, 
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active'
  },
  details: { type: mongoose.Schema.Types.Mixed }, // For additional device-specific data
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('SmartDevice', smartDeviceSchema);