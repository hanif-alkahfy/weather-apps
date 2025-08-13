const SearchHistory = require('../models/SearchHistory');

exports.getSearchHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find()
      .sort({ searchedAt: -1 })
      .limit(10);
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch search history'
    });
  }
};

exports.clearHistory = async (req, res) => {
  try {
    await SearchHistory.deleteMany({});
    
    res.json({
      success: true,
      message: 'Search history cleared'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to clear search history'
    });
  }
};