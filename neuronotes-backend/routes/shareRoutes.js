const express = require('express');
const router = express.Router();

// ✅ Corrected the path to middleware
const { protect } = require('../middlewares/authMiddleware');

// ✅ Import controller
const { shareLecture } = require('../controllers/shareController');

// 📌 Route to share a lecture with a user by username
router.post('/:id', protect, shareLecture);

module.exports = router;
