const Member = require('../models/Member');

// @desc    Get all members
// @route   GET /api/members
// @access  Public
exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, members });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new member
// @route   POST /api/members
// @access  Private (Admin/Creator)
exports.addMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json({ success: true, member });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update member
// @route   PUT /api/members/:id
// @access  Private (Admin/Creator)
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, member });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete member
// @route   DELETE /api/members/:id
// @access  Private (Creator only)
exports.deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};