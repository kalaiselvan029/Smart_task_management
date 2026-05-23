const db = require("../config/db");

// CREATE USER
const createUser = (name, email, password, callback) => {
  const sql = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, password], callback);
};

// FIND BY EMAIL
const findUserByEmail = (email, callback) => {
  const sql = `
    SELECT * FROM users WHERE email = ?
  `;

  db.query(sql, [email], callback);
};

// FIND BY ID
const findUserById = (id, callback) => {
  const sql = `
    SELECT id, name, email FROM users WHERE id = ?
  `;

  db.query(sql, [id], callback);
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};