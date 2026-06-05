const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

/**
 * POST /api/register
 * Validates input, hashes password, creates user, returns { user, token }.
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed });

    const token = signToken(user._id);
    if (req.session) req.session.userId = user._id.toString();

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin, createdAt: user.createdAt },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/login
 * Validates credentials, returns { user, token }.
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user._id);
    if (req.session) req.session.userId = user._id.toString();

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin, createdAt: user.createdAt },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/user  (protected)
 * Returns the currently authenticated user's profile.
 */
const getMe = (req, res) => {
  const { _id, name, email, isAdmin, createdAt } = req.user;
  res.json({ id: _id, name, email, isAdmin, createdAt });
};

module.exports = { register, login, getMe };
