const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: role || 'user'
    });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Strict admin whitelist — only these 5 emails may access admin portal
const ADMIN_WHITELIST = [
  'officer@talwel.in',
  'pinjarkaryash25@gmail.com',
  'talathi@talwel.in',
  'gramsevak@talwel.in',
  'super@talwel.in'
];

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // If the email is in the admin whitelist, enforce Pass@123 only
    if (ADMIN_WHITELIST.includes(email.toLowerCase())) {
      if (password !== 'Pass@123') {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      // Find or auto-create the admin account
      let user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return res.status(401).json({ message: 'Admin account not provisioned. Restart server.' });
      }
      const token = generateToken(user._id);
      return res.json({
        success: true,
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    }

    // Regular citizen login flow
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Block non-whitelisted users from admin access
    if (user.role === 'admin' || user.role === 'creator') {
      return res.status(403).json({ message: 'Access denied.' });
    }

    const token = generateToken(user._id);
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/auth/users
// @access  Private (Admin/Creator)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create default admins (run once)
// @access  Internal
exports.createDefaultAdmins = async () => {
  try {
    const admins = [
      { name: 'Super Admin',       email: 'super@talwel.in',            password: 'Pass@123', role: 'creator' },
      { name: 'Gram Sevak',        email: 'gramsevak@talwel.in',        password: 'Pass@123', role: 'admin' },
      { name: 'Talathi',           email: 'talathi@talwel.in',          password: 'Pass@123', role: 'admin' },
      { name: 'Panchayat Officer', email: 'officer@talwel.in',          password: 'Pass@123', role: 'admin' },
      { name: 'Yash Pinjarkar',    email: 'pinjarkaryash25@gmail.com',  password: 'Pass@123', role: 'admin' }
    ];

    for (let admin of admins) {
      const exists = await User.findOne({ email: admin.email });
      if (!exists) {
        await User.create(admin);
        console.log(`✅ Created admin: ${admin.email}`);
      } else {
        // Update to make sure it matches the requested configuration
        exists.password = admin.password;
        exists.role = admin.role;
        exists.name = admin.name;
        await exists.save();
        console.log(`✅ Verified/Updated admin: ${admin.email}`);
      }
    }
  } catch (error) {
    console.log('❌ Error creating admins:', error.message);
  }
};