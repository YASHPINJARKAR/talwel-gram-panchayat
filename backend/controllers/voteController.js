const Vote = require('../models/Vote');
const User = require('../models/User');
const { generateTrackingId } = require('../utils/generateId');

// @desc    Cast vote
// @route   POST /api/votes/cast
// @access  Private (User)
exports.castVote = async (req, res) => {
  try {
    const { electionName, candidateName, candidateId, ward } = req.body;

    // Check if user already voted
    const existingVote = await Vote.findOne({ 
      voterId: req.user.id,
      electionName 
    });

    if (existingVote) {
      return res.status(400).json({ message: 'You have already voted in this election' });
    }

    const transactionHash = generateTrackingId('VOTE');

    const vote = await Vote.create({
      electionName,
      candidateName,
      candidateId,
      ward,
      voterId: req.user.id,
      transactionHash
    });

    // Update user as voter
    await User.findByIdAndUpdate(req.user.id, { isVoter: true });

    res.status(201).json({ success: true, vote, transactionHash });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get election results
// @route   GET /api/votes/results/:electionName
// @access  Public
exports.getResults = async (req, res) => {
  try {
    const results = await Vote.aggregate([
      { $match: { electionName: req.params.electionName } },
      { $group: { _id: '$candidateName', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check if user voted
// @route   GET /api/votes/check/:electionName
// @access  Private
exports.checkVote = async (req, res) => {
  try {
    const vote = await Vote.findOne({ 
      voterId: req.user.id,
      electionName: req.params.electionName 
    });
    
    res.json({ success: true, hasVoted: !!vote });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};