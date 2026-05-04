const express = require('express');
const { uploadMaterial, getMaterialUrl, getMaterialsForClass } = require('../controllers/materialController');
const { protect } = require('../middlewares/authMiddleware');
const { upload } = require('../middlewares/uploadMiddleware');

const router = express.Router();

// POST /api/materials with multer upload interception
router.post('/', protect, upload.single('file'), uploadMaterial);

// GET /api/materials/:id/url - fetch secure link
router.get('/:id/url', protect, getMaterialUrl);

// GET /api/materials/class/:classId - fetch materials for a class
router.get('/class/:classId', protect, getMaterialsForClass);

module.exports = router;
