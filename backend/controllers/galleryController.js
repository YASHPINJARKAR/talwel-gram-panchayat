const Gallery = require('../models/Gallery');

// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
exports.getImages = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json({ success: true, images });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload image
// @route   POST /api/gallery/upload
// @access  Private (Admin/Creator)
exports.uploadImage = async (req, res) => {
  try {
    const image = await Gallery.create({
      ...req.body,
      image: req.file?.path || req.body.image,
      uploadedBy: req.user.id
    });
    res.status(201).json({ success: true, image });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete image
// @route   DELETE /api/gallery/:id
// @access  Private (Admin/Creator)
exports.deleteImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like image
// @route   POST /api/gallery/like/:id
// @access  Public
exports.likeImage = async (req, res) => {
  try {
    const image = await Gallery.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    res.json({ success: true, likes: image.likes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};