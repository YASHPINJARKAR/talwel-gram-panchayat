const express = require('express');
const router = express.Router();
const { 
  getMembers, addMember, updateMember, deleteMember 
} = require('../controllers/memberController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getMembers);
router.post('/', protect, authorize('admin', 'creator'), addMember);
router.put('/:id', protect, authorize('admin', 'creator'), updateMember);
router.delete('/:id', protect, authorize('creator'), deleteMember);

module.exports = router;