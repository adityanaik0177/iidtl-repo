const express = require('express');
const { getMessages } = require('../controllers/chatController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/chat/:classId - fetch chat history for a class
router.get('/:classId', protect, getMessages);

module.exports = router;
