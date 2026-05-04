const ChatMessage = require('../models/ChatMessage');

// @desc    Get all chat messages for a specific class
// @route   GET /api/chat/:classId
exports.getMessages = async (req, res) => {
  try {
    const { classId } = req.params;
    const messages = await ChatMessage.find({ roomId: classId })
      .populate('senderId', 'fullName')
      .sort({ createdAt: 1 });
      
    // Format messages to match frontend expectation
    const formattedMessages = messages.map(msg => ({
        roomId: msg.roomId,
        sender: msg.senderId?.fullName || 'Unknown',
        message: msg.content,
        timestamp: new Date(msg.createdAt).toLocaleTimeString()
    }));

    res.status(200).json({ success: true, data: formattedMessages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
