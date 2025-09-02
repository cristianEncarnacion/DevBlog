import db from "../database/db.js";

export const findAllUsers = async () => {
  const [rows] = await db.execute("SELECT * FROM users");
  return rows;
};

export const findUserById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

export const createUser = async ({ name, lastname, username, email, password }) => {
  const [result] = await db.execute(
    "INSERT INTO users (name, lastname, username, email, password) VALUES (?, ?, ?, ?, ?)",
    [name, lastname, username, email, password]
  );
  return result;
};

export const updateUser = async (id, { name, lastname, username, password }) => {
  const [result] = await db.execute(
    "UPDATE users SET name=?, lastname=?, username=?, password=? WHERE id=?",
    [name, lastname, username, password, id]
  );
  return result;
};

export const deleteUser = async (id) => {
  const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
  return result;
};
