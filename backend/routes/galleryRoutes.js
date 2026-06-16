const express = require('express');
const router = express.Router();
const { 
  getImages, uploadImage, deleteImage, likeImage 
} = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getImages);
router.post('/upload', protect, authorize('admin', 'creator'), upload.single('image'), uploadImage);
router.delete('/:id', protect, authorize('admin', 'creator'), deleteImage);
router.post('/like/:id', likeImage);

module.exports = router;