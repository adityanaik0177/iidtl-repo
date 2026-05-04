const cron = require('node-cron');
const Assignment = require('../models/Assignment');

cron.schedule('0 7 * * *', async () => {
  console.log('Running Daily Digest Cron Job...');
  try {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dueAssignments = await Assignment.find({
      deadline: { $gte: today, $lt: tomorrow }
    });

    if (dueAssignments.length > 0) {
      console.log(`Found ${dueAssignments.length} assignments due soon.`);
      // Mock email sending logic...
    }
  } catch (error) {
    console.error('Error in cron job:', error);
  }
});
