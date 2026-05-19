const User = require('../models/User');
const Task = require('../models/Task');

// @desc    Get all users
// @route   GET /api/v1/admin/users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/v1/admin/users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    await Task.deleteMany({ user: req.params.id });
    res.status(200).json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks (admin)
// @route   GET /api/v1/admin/tasks
exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().populate('user', 'name email');
    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};