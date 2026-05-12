const express = require('express');
const router = express.Router();
const { getAllTests, getTestById, createTest, seedTests } = require('../controllers/testController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getAllTests);
router.get('/:id', getTestById);
router.post('/', protect, admin, createTest);
router.post('/seed', seedTests);

module.exports = router;
