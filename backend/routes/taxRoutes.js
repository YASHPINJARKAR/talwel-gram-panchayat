const express = require('express');
const router = express.Router();
const { 
  payTax, getMyTaxes, getAllTaxes 
} = require('../controllers/taxController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/pay', protect, payTax);
router.get('/my-taxes', protect, getMyTaxes);
router.get('/', protect, authorize('admin', 'creator'), getAllTaxes);

module.exports = router;