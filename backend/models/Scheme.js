const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  department: { type: String },
  eligibility: { type: String },
  benefits: { type: String },
  officialLink: { type: String },
  applicationLink: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  isActive: { type: Boolean, default: true },
  image: { type: String },
  category: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);