const Announcement = require('../models/Announcement');
const ioConfig = require('../sockets');

exports.createAnnouncement = async (req, res) => {
  try {
    const { message, classId } = req.body;
    const createdBy = req.user.id;
    
    const newAnnouncement = new Announcement({
      message,
      classId,
      createdBy
    });
    
    await newAnnouncement.save();

    // Emit real-time notification to the class room
    ioConfig.getIO().to(classId).emit('newAnnouncement', newAnnouncement);

    res.status(201).json({ success: true, data: newAnnouncement });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getAnnouncementsForClass = async (req, res) => {
    try {
        // Fetch announcements for the class that were created within the last 24 hours
        // (Even though TTL index handles deletion, this ensures no stale data is returned if TTL job is delayed)
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const announcements = await Announcement.find({ 
            classId: req.params.classId,
            createdAt: { $gte: twentyFourHoursAgo }
        }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: announcements });
    } catch(error) {
        res.status(500).json({ success: false, error: error.message });
    }
}
