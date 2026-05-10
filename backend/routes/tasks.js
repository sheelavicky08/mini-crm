const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const tasks = await Task.find()
    .populate('lead', 'name')
    .populate('assignedTo', 'name');
  res.json(tasks);
});

router.post('/', auth, async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

router.put('/:id', auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task.assignedTo.toString() !== req.user.id)
    return res.status(403).json({ message: 'Not authorized' });
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

module.exports = router;