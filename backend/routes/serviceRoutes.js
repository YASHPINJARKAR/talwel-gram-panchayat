const express = require('express');
const router = express.Router();
const { 
  applyService, getMyServices, getAllServices, updateService 
} = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/apply', protect, applyService);
router.get('/my-services', protect, getMyServices);
router.get('/', protect, authorize('admin', 'creator'), getAllServices);
router.put('/:id', protect, authorize('admin', 'creator'), updateService);

module.exports = router;