const express = require('express');
const { createAssignment, getAssignmentsForClass } = require('../controllers/assignmentController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/assignments/:classId
router.route('/:classId').get(protect, getAssignmentsForClass);

// POST /api/assignments
router.route('/').post(protect, createAssignment);

module.exports = router;
