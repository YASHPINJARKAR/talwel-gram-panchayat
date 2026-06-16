const express = require('express');
const router = express.Router();
const razorpay = require('../utils/razorpay');
const crypto = require('crypto');
const { protect, authorize } = require('../middleware/authMiddleware');
const Service = require('../models/Service');
const Tax = require('../models/Tax');

// @desc    Get all payments (unified list)
// @route   GET /api/payments
// @access  Private (Admin/Creator)
router.get('/', protect, authorize('admin', 'creator'), async (req, res) => {
  try {
    const services = await Service.find({ paymentStatus: true }).sort({ createdAt: -1 });
    const taxes = await Tax.find({ status: 'paid' }).sort({ createdAt: -1 });

    const payments = [
      ...services.map(s => ({
        id: s._id,
        type: 'Citizen Service',
        detail: s.serviceType.toUpperCase(),
        payer: s.applicantName,
        phone: s.phone,
        email: s.email || 'N/A',
        amount: s.amount || 1,
        transactionId: s.paymentId || 'N/A',
        date: s.appliedDate || s.createdAt,
      })),
      ...taxes.map(t => ({
        id: t._id,
        type: 'Tax Payment',
        detail: t.taxType.toUpperCase(),
        payer: t.ownerName,
        phone: t.propertyId,
        email: 'N/A',
        amount: t.amount,
        transactionId: t.transactionId || 'N/A',
        date: t.paymentDate || t.createdAt,
      }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create Razorpay Order
// @route   POST /api/payments/create-order
// @access  Public
router.post('/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt = 'receipt_1' } = req.body;

    const options = {
      amount: amount * 100, // Amount in paise
      currency,
      receipt,
    };

    const order = await razorpay.orders.create(options);

    if (!order) {
      return res.status(500).json({ success: false, message: 'Failed to create order' });
    }

    res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error('Razorpay Order Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Verify Payment Signature
// @route   POST /api/payments/verify
// @access  Public
router.post('/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      res.status(200).json({ success: true, message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }
  } catch (error) {
    console.error('Razorpay Verify Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
