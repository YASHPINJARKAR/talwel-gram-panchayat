const express = require('express');
const router = express.Router();
const { 
  castVote, getResults, checkVote 
} = require('../controllers/voteController');
const { protect } = require('../middleware/authMiddleware');

router.post('/cast', protect, castVote);
router.get('/results/:electionName', getResults);
router.get('/check/:electionName', protect, checkVote);

module.exports = router;