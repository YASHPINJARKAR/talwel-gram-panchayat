const Tax = require('../models/Tax');
const { generateTrackingId } = require('../utils/generateId');

// @desc    Pay tax
// @route   POST /api/taxes/pay
// @access  Private
exports.payTax = async (req, res) => {
  try {
    const transactionId = generateTrackingId('TXN');
    
    const tax = await Tax.create({
      ...req.body,
      transactionId,
      userId: req.user.id,
      status: 'paid',
      paymentDate: Date.now()
    });

    res.status(201).json({ success: true, tax, transactionId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user tax history
// @route   GET /api/taxes/my-taxes
// @access  Private
exports.getMyTaxes = async (req, res) => {
  try {
    const taxes = await Tax.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, taxes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all tax records
// @route   GET /api/taxes
// @access  Private (Admin/Creator)
exports.getAllTaxes = async (req, res) => {
  try {
    const taxes = await Tax.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, taxes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};