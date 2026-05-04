const express = require('express');
const { generateStudyPlan } = require('../controllers/aiController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/plan', protect, generateStudyPlan);

module.exports = router;
