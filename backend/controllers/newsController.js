const News = require('../models/News');

// @desc    Get all news
// @route   GET /api/news
// @access  Public
exports.getNews = async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json({ success: true, news });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single news
// @route   GET /api/news/:id
// @access  Public
exports.getSingleNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }
    
    // Increment views
    news.views += 1;
    await news.save();
    
    res.json({ success: true, news });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add news
// @route   POST /api/news
// @access  Private (Admin/Creator)
exports.addNews = async (req, res) => {
  try {
    const news = await News.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json({ success: true, news });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update news
// @route   PUT /api/news/:id
// @access  Private (Admin/Creator)
exports.updateNews = async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, news });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete news
// @route   DELETE /api/news/:id
// @access  Private (Creator only)
exports.deleteNews = async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'News deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};