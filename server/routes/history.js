const express = require('express');
const { getSearchHistory, clearHistory } = require('../controllers/historyController');

const router = express.Router();

router.get('/', getSearchHistory);
router.delete('/', clearHistory);

module.exports = router;