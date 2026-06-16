const mongoose = require('mongoose');

const cleanVillageSchema = new mongoose.Schema({
  workerName: { type: String, required: true },
  workerId: { type: String },
  area: { type: String, required: true },
  ward: { type: String },
  date: { type: Date, default: Date.now },
  status: { 
    type: String, 
    enum: ['completed', 'pending', 'in-progress'],
    default: 'pending'
  },
  garbageCollected: { type: Number }, // in kg
  vehicleUsed: { type: String },
  supervisor: { type: String },
  notes: { type: String },
  images: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('CleanVillage', cleanVillageSchema);