const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
});

router.post('/', auth, async (req, res) => {
  const company = await Company.create(req.body);
  res.json(company);
});

router.get('/:id', auth, async (req, res) => {
  const company = await Company.findById(req.params.id);
  const leads = await Lead.find({ company: req.params.id, isDeleted: false });
  res.json({ company, leads });
});

module.exports = router;