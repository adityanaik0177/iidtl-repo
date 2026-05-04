const express = require('express');
const assignmentRoutes = require('./assignmentRoutes');
const activityRoutes = require('./activityRoutes');
const materialRoutes = require('./materialRoutes');
const authRoutes = require('./authRoutes');
const aiRoutes = require('./aiRoutes');
const classRoutes = require('./classRoutes');
const announcementRoutes = require('./announcementRoutes');
const chatRoutes = require('./chatRoutes');

const router = express.Router();

router.use('/assignments', assignmentRoutes);
router.use('/activities', activityRoutes);
router.use('/materials', materialRoutes);
router.use('/auth', authRoutes);
router.use('/ai', aiRoutes);
router.use('/classes', classRoutes);
router.use('/announcements', announcementRoutes);
router.use('/chat', chatRoutes);

module.exports = router;
