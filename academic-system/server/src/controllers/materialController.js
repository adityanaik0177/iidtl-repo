const StudyMaterial = require('../models/StudyMaterial');
const AWS = require('aws-sdk');

// Note: Ensure AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY are in .env implicitly for AWS SDK
const s3 = new AWS.S3({
  region: process.env.AWS_REGION || 'us-east-1'
});

// @desc    Upload new study material
// @route   POST /api/materials
exports.uploadMaterial = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const { title, classId, isSensitive } = req.body;
    let fileUrl = req.file.filename;

    // In a full production env, we'd upload directly to S3 here. 
    // For this design, we are saving it locally and treating S3 via the signed URL below.

    const newMaterial = await StudyMaterial.create({
      title,
      classId,
      fileUrl,
      isSensitive: isSensitive === 'true',
      uploadedBy: req.user.id
    });

    res.status(201).json({ success: true, data: newMaterial });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get secure signed URL or public URL for study material
// @route   GET /api/materials/:id/url
exports.getMaterialUrl = async (req, res) => {
  try {
    const material = await StudyMaterial.findById(req.params.id);
    
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    // For the hackathon demo, we bypass S3 and serve all files directly from the backend's static folder
    const serverUrl = process.env.SERVER_URL || 'http://localhost:5000';
    return res.json({ success: true, url: `${serverUrl}/public/${material.fileUrl}` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get all materials for a specific class
// @route   GET /api/materials/class/:classId
exports.getMaterialsForClass = async (req, res) => {
  try {
    const materials = await StudyMaterial.find({ classId: req.params.classId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: materials });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
