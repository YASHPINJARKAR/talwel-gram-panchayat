const SmartDevice = require('../models/SmartDevice');

// @desc    Get all smart devices
// @route   GET /api/smart-devices
// @access  Public
exports.getDevices = async (req, res) => {
  try {
    const devices = await SmartDevice.find();
    res.json({ success: true, devices });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get devices by type
// @route   GET /api/smart-devices/:type
// @access  Public
exports.getDevicesByType = async (req, res) => {
  try {
    const devices = await SmartDevice.find({ deviceType: req.params.type });
    res.json({ success: true, devices });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add device
// @route   POST /api/smart-devices
// @access  Private (Admin/Creator)
exports.addDevice = async (req, res) => {
  try {
    const device = await SmartDevice.create(req.body);
    res.status(201).json({ success: true, device });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update device status
// @route   PUT /api/smart-devices/:id
// @access  Private (Admin/Creator)
exports.updateDevice = async (req, res) => {
  try {
    const device = await SmartDevice.findByIdAndUpdate(
      req.params.id, 
      { ...req.body, lastUpdated: Date.now() }, 
      { new: true }
    );
    res.json({ success: true, device });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};