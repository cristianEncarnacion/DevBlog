import db from "../database/db.js";

export const findAllLikes = async () => {
  const [rows] = await db.execute("SELECT * FROM likes");
  return rows;
};

export const findLikeById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM likes WHERE id = ?", [id]);
  return rows[0];
};

export const findLikesByPostId = async (postId) => {
  const [rows] = await db.execute("SELECT * FROM likes WHERE post_id = ?", [postId]);
  return rows;
};

export const createLike = async ({ postId, userId }) => {
  const [result] = await db.execute(
    "INSERT IGNORE INTO likes (post_id, user_id) VALUES (?, ?)",
    [postId, userId]
  );
  return result;
};

export const deleteLike = async (postId, userId) => {
  const [result] = await db.execute("DELETE FROM likes WHERE post_id = ? AND user_id = ?", [postId, userId]);
  return result;
};
