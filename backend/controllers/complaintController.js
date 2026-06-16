const Complaint = require('../models/Complaint');
const { generateTrackingId } = require('../utils/generateId');

// @desc    Create complaint
// @route   POST /api/complaints
// @access  Public
exports.createComplaint = async (req, res) => {
  try {
    const trackingId = generateTrackingId('CMP');
    
    const complaint = await Complaint.create({
      ...req.body,
      trackingId,
      userId: req.user?.id
    });

    res.status(201).json({ 
      success: true, 
      complaint,
      trackingId 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private (Admin/Creator)
exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user complaints
// @route   GET /api/complaints/my-complaints
// @access  Private
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track complaint by tracking ID
// @route   GET /api/complaints/track/:trackingId
// @access  Public
exports.trackComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ trackingId: req.params.trackingId });
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private (Admin/Creator)
exports.updateComplaint = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    
    const updateData = { status };
    
    if (status === 'resolved') {
      updateData.resolvedAt = Date.now();
    }
    
    if (remarks) {
      updateData.$push = { 
        remarks: { text: remarks, by: req.user.name, date: Date.now() }
      };
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true }
    );
    
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};