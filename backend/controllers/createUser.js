const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const User = require('../models/User');
  const hash = await bcrypt.hash('Admin@1234', 10);
  await User.create({ name: 'Admin', email: 'admin@crm.com', password: hash });
  console.log('User created!');
  process.exit();
});