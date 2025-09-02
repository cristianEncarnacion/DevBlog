import db from "../database/db.js";

export const likeComment = async (commentId, userId) => {
  const [result] = await db.execute(
    "INSERT IGNORE INTO comment_likes (comment_id, user_id) VALUES (?, ?)",
    [commentId, userId]
  );
  return result;
};

export const unlikeComment = async (commentId, userId) => {
  const [result] = await db.execute(
    "DELETE FROM comment_likes WHERE comment_id = ? AND user_id = ?",
    [commentId, userId]
  );
  return result;
};

export const countCommentLikes = async (commentId) => {
  const [rows] = await db.execute(
    "SELECT COUNT(*) as likes FROM comment_likes WHERE comment_id = ?",
    [commentId]
  );
  return rows[0]?.likes || 0;
};

export const userLikedComment = async (commentId, userId) => {
  const [rows] = await db.execute(
    "SELECT 1 FROM comment_likes WHERE comment_id = ? AND user_id = ?",
    [commentId, userId]
  );
  return rows.length > 0;
};
