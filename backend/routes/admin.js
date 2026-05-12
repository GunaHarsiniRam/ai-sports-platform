const express = require('express');
const router = express.Router();
const { getAllAthletes, getAllResults, updateResultStatus, getStatistics } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/athletes', protect, admin, getAllAthletes);
router.get('/results', protect, admin, getAllResults);
router.put('/results/:id', protect, admin, updateResultStatus);
router.get('/statistics', protect, admin, getStatistics);

module.exports = router;
