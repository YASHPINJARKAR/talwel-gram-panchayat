const Service = require('../models/Service');
const { generateTrackingId } = require('../utils/generateId');

// @desc    Apply for service/certificate
// @route   POST /api/services/apply
// @access  Private
exports.applyService = async (req, res) => {
  try {
    const applicationId = generateTrackingId('SER');
    
    const service = await Service.create({
      ...req.body,
      applicationId,
      userId: req.user.id
    });

    res.status(201).json({ success: true, service, applicationId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user services
// @route   GET /api/services/my-services
// @access  Private
exports.getMyServices = async (req, res) => {
  try {
    const services = await Service.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all services
// @route   GET /api/services
// @access  Private (Admin/Creator)
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, services });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update service status
// @route   PUT /api/services/:id
// @access  Private (Admin/Creator)
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json({ success: true, service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};