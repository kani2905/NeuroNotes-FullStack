const express = require('express');
const router = express.Router();

const { protect } = require('../middlewares/authMiddleware');
const { trackStudyTime, getAnalytics } = require('../controllers/userController');

router.post('/track-study', protect, trackStudyTime);
router.get('/analytics', protect, getAnalytics);

module.exports = router;
