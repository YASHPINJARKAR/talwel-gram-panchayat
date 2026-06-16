const express = require('express');
const router = express.Router();
const { 
  getNews, getSingleNews, addNews, updateNews, deleteNews 
} = require('../controllers/newsController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getNews);
router.get('/:id', getSingleNews);
router.post('/', protect, authorize('admin', 'creator'), addNews);
router.put('/:id', protect, authorize('admin', 'creator'), updateNews);
router.delete('/:id', protect, authorize('creator'), deleteNews);

module.exports = router;