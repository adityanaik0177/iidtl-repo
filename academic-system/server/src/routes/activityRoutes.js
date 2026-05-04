const express = require('express');
const { createActivity, getActivities, updateActivity, deleteActivity } = require('../controllers/activityController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .post(protect, createActivity);

router.route('/:classId')
  .get(protect, getActivities);
  
router.route('/:id')
  .put(protect, updateActivity)
  .delete(protect, deleteActivity);

module.exports = router;
