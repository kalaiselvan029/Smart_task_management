const db = require("../config/db");

// GET
const getTasks = (userId, callback) => {
  const sql = "SELECT * FROM tasks WHERE user_id = ?";
  db.query(sql, [userId], callback);
};

// ADD (FIXED SAFE)
const addTask = (userId, title, status, callback) => {
  const sql = `
    INSERT INTO tasks (user_id, title, status)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [userId, title, status], callback);
};

// UPDATE
const updateTask = (id, status, callback) => {
  const sql = `
    UPDATE tasks SET status = ? WHERE id = ?
  `;

  db.query(sql, [status, id], callback);
};

// DELETE
const deleteTask = (id, callback) => {
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [id], callback);
};

module.exports = {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
};