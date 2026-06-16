const mongoose = require('mongoose');

const chatbotSchema = new mongoose.Schema({
  question: { type: String, required: true, unique: true },
  answer: { type: String, required: true },
  keywords: [{ type: String }],
  category: { type: String },
  hits: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Chatbot', chatbotSchema);