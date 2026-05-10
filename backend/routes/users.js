const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const users = await User.find({}, 'name email');
  res.json(users);
});

module.exports = router;