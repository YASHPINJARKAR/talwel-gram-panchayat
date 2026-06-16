const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');

// Get all schemes
router.get('/', async (req, res) => {
  try {
    const schemes = await Scheme.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, schemes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add scheme (admin only)
router.post('/', async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json({ success: true, scheme });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;