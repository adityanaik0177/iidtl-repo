const CIEActivity = require('../models/CIEActivity');

// @desc    Create a new Calendar Event / CIE Activity
// @route   POST /api/activities
exports.createActivity = async (req, res) => {
  try {
    const { title, type, classId, scheduledDate, maxMarks } = req.body;
    
    const newActivity = await CIEActivity.create({
      title,
      type,
      classId,
      scheduledDate,
      maxMarks
    });
    
    res.status(201).json({ success: true, data: newActivity });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get all calendar events for a specific class
// @route   GET /api/activities/:classId
exports.getActivities = async (req, res) => {
  try {
    const activities = await CIEActivity.find({ classId: req.params.classId });
    res.status(200).json({ success: true, count: activities.length, data: activities });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Update a calendar event
// @route   PUT /api/activities/:id
exports.updateActivity = async (req, res) => {
  try {
    const activity = await CIEActivity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }
    
    res.status(200).json({ success: true, data: activity });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Delete a calendar event
// @route   DELETE /api/activities/:id
exports.deleteActivity = async (req, res) => {
  try {
    await CIEActivity.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, data: {} });
  } catch(error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
