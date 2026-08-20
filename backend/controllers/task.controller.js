const Task = require("../models/task.model");

// ============================
// Create Task
// ============================

const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = new Task({
      title,
      description,
      status,
      user: req.user.id,
    });

    await task.save();

    res.status(201).json({
      success: true,
      msg: "Task created successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
};

// ============================
// Get All Tasks
// ============================

const getTasks = async (req, res, next) => {
  try {
    const { title, status } = req.query;

    const filter = {
      user: req.user.id,
    };

    if (title) {
      const sanitizedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = {
        $regex: sanitizedTitle,
        $options: "i",
      };
    }

    if (status) {
      filter.status = status;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (err) {
    next(err);
  }
};

// ============================
// Update Task
// ============================

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (status !== undefined) updateFields.status = status;

    const task = await Task.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id,
      },
      updateFields,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        msg: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      msg: "Task updated successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
};

// ============================
// Delete Task
// ============================

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        msg: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      msg: "Task deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// ============================
// Upload Task Attachment
// ============================

const uploadAttachment = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        msg: "No file uploaded",
      });
    }

    const task = await Task.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        msg: "Task not found",
      });
    }

    task.attachment = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
    };

    await task.save();

    res.status(200).json({
      success: true,
      msg: "Attachment uploaded successfully",
      task,
    });
  } catch (err) {
    next(err);
  }
};

// ============================
// Export
// ============================

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  uploadAttachment,
};