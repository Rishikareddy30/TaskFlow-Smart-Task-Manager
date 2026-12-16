const mongoose = require("mongoose");
const Task = require("../models/Task");

// @desc    Get all tasks
// @route   GET /api/tasks
const getTasks = async (req, res) => {
    console.log("GET TASKS FUNCTION CALLED!");
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  }  catch (error) {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input value" });
  }
  console.error(error);
  res.status(500).json({ message: "Server error" });
}
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      dueDate,
    });

    res.status(201).json(task);
  } catch (error) {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input value" });
  }
  console.error(error);
  res.status(500).json({ message: "Server error" });
}
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input value" });
  }
  console.error(error);
  res.status(500).json({ message: "Server error" });
}
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input value" });
  }
  console.error(error);
  res.status(500).json({ message: "Server error" });
}
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
