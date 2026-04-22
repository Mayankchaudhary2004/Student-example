const express = require('express');
const router = express.Router();
const { updatePassword, updateCourse, getProfile } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

// All routes below use the protect middleware
router.use(protect);

router.get('/profile', getProfile);
router.put('/update-password', updatePassword);
router.put('/update-course', updateCourse);

module.exports = router;
