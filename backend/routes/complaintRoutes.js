const express = require('express');
const router = express.Router();
const { 
  createComplaint, getComplaints, getMyComplaints, 
  trackComplaint, updateComplaint 
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', createComplaint);
router.get('/track/:trackingId', trackComplaint);
router.get('/', protect, authorize('admin', 'creator'), getComplaints);
router.get('/my-complaints', protect, getMyComplaints);
router.put('/:id', protect, authorize('admin', 'creator'), updateComplaint);

module.exports = router;