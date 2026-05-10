const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status } = req.query;
    const query = { isDeleted: false };
    if (search) query.name = { $regex: search, $options: 'i' };
    if (status) query.status = status;
    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .populate('assignedTo', 'name')
      .populate('company', 'name')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ leads, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const leadData = { ...req.body };
    if (!leadData.company) delete leadData.company;
    if (!leadData.assignedTo) delete leadData.assignedTo;
    const lead = await Lead.create(leadData);
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const leadData = { ...req.body };
    if (!leadData.company) delete leadData.company;
    if (!leadData.assignedTo) delete leadData.assignedTo;
    const lead = await Lead.findByIdAndUpdate(req.params.id, leadData, { new: true });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Lead.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;