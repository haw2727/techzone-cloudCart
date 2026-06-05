const User = require('../models/User');

/**
 * GET /api/users  (admin)
 * Returns all users without their passwords.
 */
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/users/:id  (admin)
 * Deletes a user by ID; 404 if not found.
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/:id/admin  (admin)
 * Toggles the isAdmin flag for a user; 404 if not found.
 */
const toggleAdmin = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isAdmin: req.body.isAdmin },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers, deleteUser, toggleAdmin };
