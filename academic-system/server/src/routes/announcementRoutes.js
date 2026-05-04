const express = require('express');
const router = express.Router();
const { createAnnouncement, getAnnouncementsForClass } = require('../controllers/announcementController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, createAnnouncement);
router.get('/:classId', protect, getAnnouncementsForClass);

module.exports = router;
