import db from "../database/db.js";

export const findAllDraftsByUser = async (userId) => {
  const [rows] = await db.execute("SELECT * FROM draft WHERE user_id = ? ORDER BY created_in DESC", [userId]);
  return rows;
};

export const findDraftById = async (id, userId) => {
  const [rows] = await db.execute("SELECT * FROM draft WHERE id = ? AND user_id = ?", [id, userId]);
  return rows[0];
};

export const createDraft = async ({ title, tags = "", summary = "", content = "", categoryId, userId, image }) => {
  const [result] = await db.execute(
    "INSERT INTO draft (title, tags, summary, content, categoryId, user_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title, tags, summary, content, categoryId, userId, image]
  );
  return result;
};

export const updateDraft = async (id, userId, { title, tags = "", summary = "", content = "", categoryId, image }) => {
  const [result] = await db.execute(
    "UPDATE draft SET title=?, tags=?, summary=?, content=?, categoryId=?, image=? WHERE id=? AND user_id=?",
    [title, tags, summary, content, categoryId, image, id, userId]
  );
  return result;
};

export const deleteDraft = async (id, userId) => {
  const [result] = await db.execute("DELETE FROM draft WHERE id = ? AND user_id = ?", [id, userId]);
  return result;
};
