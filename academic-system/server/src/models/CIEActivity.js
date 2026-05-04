const mongoose = require('mongoose');

const cieActivitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['Quiz', 'Exam', 'Project', 'Presentation'] },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  scheduledDate: { type: Date, required: true },
  maxMarks: { type: Number, default: 100 }
}, { timestamps: true });

module.exports = mongoose.model('CIEActivity', cieActivitySchema);
