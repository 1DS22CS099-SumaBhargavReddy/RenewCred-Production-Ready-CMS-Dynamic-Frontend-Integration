const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { getIsInMemoryFallback } = require('../config/db.js');

// In-Memory User fallback store if DB is offline
const inMemoryUsers = [
  {
    id: 'usr_admin_default',
    username: 'admin',
    email: 'admin@renewcred.com',
    passwordHash: bcrypt.hashSync('Admin@123456', 10),
    role: 'admin'
  }
];

const generateToken = (id, username, email) => {
  const secret = process.env.JWT_SECRET || 'renewcred_assignment_secret_key_2026';
  return jwt.sign({ id, username, email }, secret, { expiresIn: '7d' });
};

// @desc    Auth admin & get token
// @route   POST /api/v1/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.'
      });
    }

    if (getIsInMemoryFallback()) {
      const user = inMemoryUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user && bcrypt.compareSync(password, user.passwordHash)) {
        const token = generateToken(user.id, user.username, user.email);
        return res.json({
          success: true,
          token,
          user: { id: user.id, username: user.username, email: user.email, role: user.role }
        });
      }
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // MongoDB Mode
    const user = await User.findOne({ email: email.toLowerCase() });
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id, user.username, user.email);
      return res.json({
        success: true,
        token,
        user: { id: user._id, username: user.username, email: user.email, role: user.role }
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.'
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server authentication error.' });
  }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.admin
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving profile.' });
  }
};

// @desc    Seed initial admin account
// @route   POST /api/v1/auth/seed
// @access  Public
const seedAdmin = async (req, res) => {
  try {
    if (getIsInMemoryFallback()) {
      return res.json({ success: true, message: 'Default in-memory admin active: admin@renewcred.com / Admin@123456' });
    }

    const adminExists = await User.findOne({ email: 'admin@renewcred.com' });
    if (!adminExists) {
      await User.create({
        username: 'admin',
        email: 'admin@renewcred.com',
        password: 'Admin@123456',
        role: 'admin'
      });
      return res.json({ success: true, message: 'Admin user seeded successfully: admin@renewcred.com / Admin@123456' });
    }

    res.json({ success: true, message: 'Admin user already exists.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { login, getMe, seedAdmin };
