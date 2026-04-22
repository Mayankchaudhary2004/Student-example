const Student = require('../models/Student');

// @desc    Update student password
// @route   PUT /api/update-password
// @access  Private
const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: 'Please provide both old and new passwords' });
    }

    const student = await Student.findById(req.student.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Check if old password matches
    if (!(await student.comparePassword(oldPassword))) {
      return res.status(401).json({ message: 'Invalid old password' });
    }

    // Update to new password - pre-save hook will hash it
    student.password = newPassword;
    await student.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update student course
// @route   PUT /api/update-course
// @access  Private
const updateCourse = async (req, res) => {
  try {
    const { course } = req.body;

    if (!course) {
      return res.status(400).json({ message: 'Please provide a new course' });
    }

    const student = await Student.findById(req.student.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    student.course = course;
    await student.save();

    res.json({ 
      message: 'Course updated successfully',
      course: student.course
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student profile
// @route   GET /api/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.student.id).select('-password');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  updatePassword,
  updateCourse,
  getProfile
};
