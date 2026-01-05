const Task = require('../models/Task'); // Ensure filename matches your actual file

// @desc    Get all tasks for the logged-in user's Organization
// @route   GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20; 
    const skip = (page - 1) * limit;

    const tasks = await Task.find({ organizationId: req.user.organizationId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  if (!req.body.title) {
    res.status(400);
    throw new Error('Please add a text field');
  }

  const taskData = {
    title: req.body.title,
    description: req.body.description || "No description", 
    status: 'Todo',
    user: req.user.id,
    organizationId: req.user.organizationId
  };

  if (req.body.dueDate) {
    taskData.dueDate = req.body.dueDate;
  }

  const task = await Task.create(taskData);
  res.status(200).json(task);
};

// @desc    Update task (Used for Drag & Drop Status Change)
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(400);
    throw new Error('Task not found');
  }

  const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedTask);
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.organizationId.toString() !== req.user.organizationId.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await task.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add a comment to a task
// @route   POST /api/tasks/:id/comments
const addComment = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  const comment = {
    user: req.user.id,
    name: req.user.name, 
    text: req.body.text
  };

  task.comments.push(comment);
  await task.save();

  res.status(200).json(task); 
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  addComment, // <--- Exporting the new function
};