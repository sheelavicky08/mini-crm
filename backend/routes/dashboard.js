const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const [totalLeads, qualifiedLeads, tasksDueToday, completedTasks] = await Promise.all([
    Lead.countDocuments({ isDeleted: false }),
    Lead.countDocuments({ isDeleted: false, status: 'Qualified' }),
    Task.countDocuments({ dueDate: { $gte: today, $lt: tomorrow } }),
    Task.countDocuments({ status: 'Done' }),
  ]);

  res.json({ totalLeads, qualifiedLeads, tasksDueToday, completedTasks });
});

module.exports = router;