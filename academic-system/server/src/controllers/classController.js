const Class = require('../models/Class');
const User = require('../models/User');

exports.createClass = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Class name is required' });

    // Generate a random 6 character code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    const newClass = await Class.create({
      name,
      code,
      teacher: req.user.id
    });

    // Add to teacher's enrolledClasses (so they also "belong" to it)
    await User.findByIdAndUpdate(req.user.id, { $push: { enrolledClasses: newClass._id } });

    res.status(201).json({ success: true, data: newClass });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.joinClass = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'Class code is required' });

    const targetClass = await Class.findOne({ code: code.toUpperCase() });
    if (!targetClass) return res.status(404).json({ success: false, message: 'Class not found or invalid code' });

    // Check user and roles
    const user = await User.findById(req.user.id);
    
    // Check if already enrolled
    if (user.enrolledClasses.includes(targetClass._id)) {
      return res.status(400).json({ success: false, message: 'You are already enrolled in this class' });
    }

    // Restrict students to only one class
    if (user.role === 'Student' && user.enrolledClasses.length >= 1) {
      return res.status(400).json({ success: false, message: 'Students can only join one class.' });
    }

    await User.findByIdAndUpdate(req.user.id, { $push: { enrolledClasses: targetClass._id } });

    res.status(200).json({ success: true, data: targetClass });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getMyClasses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledClasses');
    res.status(200).json({ success: true, data: user.enrolledClasses });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
