const express = require('express');
const router = express.Router();
const { 
  getDevices, getDevicesByType, addDevice, updateDevice 
} = require('../controllers/smartDeviceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getDevices);
router.get('/:type', getDevicesByType);
router.post('/', protect, authorize('admin', 'creator'), addDevice);
router.put('/:id', protect, authorize('admin', 'creator'), updateDevice);

module.exports = router;