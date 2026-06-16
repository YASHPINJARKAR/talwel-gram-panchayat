const mongoose = require('mongoose');

const agricultureSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['crop', 'tip', 'scheme', 'price', 'weather'],
    required: true 
  },
  title: { type: String, required: true },
  description: { type: String },
  cropName: { type: String },
  season: { type: String },
  marketPrice: { type: Number },
  tips: { type: String },
  image: { type: String },
  postedBy: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Agriculture', agricultureSchema);