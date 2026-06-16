const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  electionName: { type: String, required: true },
  candidateName: { type: String, required: true },
  candidateId: { type: String },
  voterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  ward: { type: String },
  date: { type: Date, default: Date.now },
  transactionHash: { type: String, unique: true } // For blockchain-like verification
}, { timestamps: true });

module.exports = mongoose.model('Vote', voteSchema);