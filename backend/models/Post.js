import db from "../database/db.js";

export const findAllPosts = async () => {
  const [rows] = await db.execute("SELECT * FROM posts");
  return rows;
};

export const findPostById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM posts WHERE id = ?", [id]);
  return rows[0];
};

export const createPost = async ({ title, tags, summary, content, categoryId, userId, image, author }) => {
  // Sanitize input: convert undefined to null
  const params = [title, tags, summary, content, categoryId, userId, image, author].map(v => v === undefined ? null : v);
  const [result] = await db.execute(
    "INSERT INTO posts (title, tags, summary, content, categoryId, user_id, image, author) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    params
  );
  return result;
};

export const updatePost = async (id, { title, tags, summary, content, categoryId, image }) => {
  const [result] = await db.execute(
    "UPDATE posts SET title=?, tags=?, summary=?, content=?, categoryId=?, image=? WHERE id=?",
    [title, tags, summary, content, categoryId, image, id]
  );
  return result;
};

export const deletePost = async (id) => {
  const [result] = await db.execute("DELETE FROM posts WHERE id = ?", [id]);
  return result;
};
