const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET /api/tasks - list all tasks, with optional filter/sort (bonus feature)
// query params: status, priority, sortBy (createdAt|dueDate|priority), order (asc|desc)
router.get("/", async (req, res) => {
  try {
    const { status, priority, sortBy = "createdAt", order = "desc" } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const sortOrder = order === "asc" ? 1 : -1;
    const allowedSortFields = ["createdAt", "dueDate", "priority", "title"];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

    const tasks = await Task.find(filter).sort({ [sortField]: sortOrder });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch tasks", error: err.message });
  }
});

// GET /api/tasks/:id - get a single task
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    res.status(400).json({ success: false, message: "Invalid task ID", error: err.message });
  }
});

// POST /api/tasks - create a new task
router.post("/", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.create({ title, description, status, priority, dueDate });
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "Failed to create task", error: err.message });
  }
});

// PUT /api/tasks/:id - update an existing task
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(400).json({ success: false, message: "Failed to update task", error: err.message });
  }
});

// DELETE /api/tasks/:id - delete a task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({ success: true, data: task, message: "Task deleted" });
  } catch (err) {
    res.status(400).json({ success: false, message: "Invalid task ID", error: err.message });
  }
});

module.exports = router;
