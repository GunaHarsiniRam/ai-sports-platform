const express = require('express');
const router = express.Router();
const { getUserResults, getResultById, getLeaderboard } = require('../controllers/resultController');
const { protect } = require('../middleware/auth');

// leaderboard MUST be before /:id to avoid conflict
router.get('/leaderboard', getLeaderboard);
router.get('/', protect, getUserResults);
router.get('/:id', protect, getResultById);

module.exports = router;
