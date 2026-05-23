const express = require("express");
const router = express.Router();

const {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  getTaskStats,
} = require("../controllers/taskController");

// GET TASKS
router.get("/:userId", getTasks);

// ADD TASK
router.post("/", addTask);

// UPDATE
router.put("/:id", updateTask);

// DELETE
router.delete("/:id", deleteTask);

// STATS
router.get("/stats/:userId", getTaskStats);

module.exports = router;