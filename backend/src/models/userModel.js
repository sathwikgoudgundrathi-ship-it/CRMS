const { pool } = require("../config/db");

async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, name, email, password_hash, created_at, updated_at FROM users WHERE email = ? LIMIT 1",
    [email],
  );
  return rows[0] || null;
}

async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );

  return {
    id: result.insertId,
    name,
    email,
  };
}

module.exports = {
  findUserByEmail,
  createUser,
};

