const express = require('express');
const router = express.Router();
const { 
  askQuestion, addQA, getAllQA 
} = require('../controllers/chatbotController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/ask', askQuestion);
router.post('/add', protect, authorize('admin', 'creator'), addQA);
router.get('/all', protect, authorize('admin', 'creator'), getAllQA);

module.exports = router;