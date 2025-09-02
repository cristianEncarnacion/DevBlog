import db from "../database/db.js";

export const findAllCategories = async () => {
  const [rows] = await db.execute("SELECT * FROM categories");
  return rows;
};

export const findCategoryById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM categories WHERE id = ?", [id]);
  return rows[0];
};

export const findCategoriesByUserId = async (userId) => {
  const [rows] = await db.execute("SELECT * FROM categories WHERE user_id = ?", [userId]);
  return rows;
};

export const createCategory = async ({ name, userId }) => {
  const [result] = await db.execute(
    "INSERT INTO categories (name, user_id) VALUES (?, ?)",
    [name, userId]
  );
  return result;
};

export const updateCategory = async (id, { name }) => {
  const [result] = await db.execute(
    "UPDATE categories SET name=? WHERE id=?",
    [name, id]
  );
  return result;
};

export const deleteCategory = async (id) => {
  const [result] = await db.execute("DELETE FROM categories WHERE id = ?", [id]);
  return result;
};
