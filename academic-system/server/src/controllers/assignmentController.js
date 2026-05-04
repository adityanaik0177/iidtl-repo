const Assignment = require('../models/Assignment');
const ioConfig = require('../sockets');

exports.createAssignment = async (req, res) => {
  try {
    const { title, description, classId, deadline } = req.body;
    const createdBy = req.body.createdBy || req.user.id;
    
    const newAssignment = new Assignment({
      title,
      description,
      classId,
      deadline,
      createdBy
    });
    
    await newAssignment.save();

    // Emit real-time notification to the class room
    ioConfig.getIO().to(classId).emit('newAssignment', {
      message: `New Assignment Created: ${title}`,
      assignmentId: newAssignment._id,
      deadline
    });

    res.status(201).json({ success: true, data: newAssignment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getAssignmentsForClass = async (req, res) => {
    try {
        const assignments = await Assignment.find({ classId: req.params.classId });
        res.status(200).json({ success: true, data: assignments });
    } catch(error) {
        res.status(500).json({ success: false, error: error.message });
    }
}
