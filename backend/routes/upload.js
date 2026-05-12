const express = require('express');
const router = express.Router();
const { uploadVideo, getUploadStatus } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/video', protect, upload.single('video'), uploadVideo);
router.get('/status/:id', protect, getUploadStatus);

module.exports = router;
