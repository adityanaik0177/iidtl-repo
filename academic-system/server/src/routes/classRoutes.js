const express = require('express');
const { createClass, joinClass, getMyClasses } = require('../controllers/classController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', protect, authorize('Teacher', 'Admin'), createClass);
router.post('/join', protect, joinClass);
router.get('/', protect, getMyClasses);

module.exports = router;
