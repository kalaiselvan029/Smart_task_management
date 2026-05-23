const Task = require("../models/taskModel");

// GET
exports.getTasks = (req, res) => {
  const { userId } = req.params;

  Task.getTasks(userId, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Fetch Error" });
    }

    res.json(result);
  });
};

// 🔥 ADD TASK (FIXED)
exports.addTask = (req, res) => {
  console.log("🔥 BODY:", req.body);

  const { userId, title } = req.body;
  const status = req.body.status || "pending";

  if (!userId || !title) {
    return res.status(400).json({
      message: "userId and title required",
    });
  }

  Task.addTask(userId, title, status, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "DB Error" });
    }

    res.status(201).json({
      message: "Task Added Successfully",
      result,
    });
  });
};

// UPDATE
exports.updateTask = (req, res) => {
  const { status } = req.body;

  Task.updateTask(req.params.id, status, (err) => {
    if (err) {
      return res.status(500).json({ message: "Update Error" });
    }

    res.json({ message: "Updated" });
  });
};

// DELETE
exports.deleteTask = (req, res) => {
  Task.deleteTask(req.params.id, (err) => {
    if (err) {
      return res.status(500).json({ message: "Delete Error" });
    }

    res.json({ message: "Deleted" });
  });
};

// STATS
exports.getTaskStats = (req, res) => {
  const { userId } = req.params;

  Task.getTasks(userId, (err, tasks) => {
    if (err) {
      return res.status(500).json({ message: "Stats Error" });
    }

    res.json({
      total: tasks.length,
      pending: tasks.filter(t => t.status === "pending").length,
      completed: tasks.filter(t => t.status === "completed").length,
    });
  });
};