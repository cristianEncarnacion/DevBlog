export const findRepliesByCommentId = async (commentId, userId = null) => {
  const [rows] = await db.execute(`
    SELECT 
      c.*, 
      u.name, 
      u.lastname,
      DATE_FORMAT(c.created_at, '%d/%m/%Y %H:%i') as created_at,
      COALESCE(lc.likes_count, 0) as likes_count,
      CASE WHEN ul.user_id IS NOT NULL THEN 1 ELSE 0 END as user_liked
    FROM comments c
    LEFT JOIN users u ON c.user_id = u.id
    LEFT JOIN (
      SELECT comment_id, COUNT(*) as likes_count 
      FROM comment_likes 
      GROUP BY comment_id
    ) lc ON c.id = lc.comment_id
    LEFT JOIN comment_likes ul ON c.id = ul.comment_id AND ul.user_id = ?
    WHERE c.parent_id = ?
    ORDER BY c.created_at ASC
  `, [userId, commentId]);
  return rows;
};
import db from "../database/db.js";

export const findAllComments = async () => {
  const [rows] = await db.execute("SELECT * FROM comments");
  return rows;
};

export const findCommentById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM comments WHERE id = ?", [id]);
  return rows[0];
};

export const findCommentsByPostId = async (postId, userId = null) => {
  const [rows] = await db.execute(`
    SELECT 
      c.*, 
      u.name, 
      u.lastname,
      DATE_FORMAT(c.created_at, '%d/%m/%Y %H:%i') as created_at,
      COALESCE(lc.likes_count, 0) as likes_count,
      CASE WHEN ul.user_id IS NOT NULL THEN 1 ELSE 0 END as user_liked
    FROM comments c
    LEFT JOIN users u ON c.user_id = u.id
    LEFT JOIN (
      SELECT comment_id, COUNT(*) as likes_count 
      FROM comment_likes 
      GROUP BY comment_id
    ) lc ON c.id = lc.comment_id
    LEFT JOIN comment_likes ul ON c.id = ul.comment_id AND ul.user_id = ?
    WHERE c.post_id = ? AND c.parent_id IS NULL
    ORDER BY c.created_at DESC
  `, [userId, postId]);
  return rows;
};

export const createComment = async ({ postId, userId, content, parentId = null }) => {
  const [result] = await db.execute(
    "INSERT INTO comments (post_id, user_id, content, parent_id) VALUES (?, ?, ?, ?)",
    [postId, userId, content, parentId]
  );
  return result;
};

export const updateComment = async (id, { content }) => {
  const [result] = await db.execute(
    "UPDATE comments SET content=? WHERE id=?",
    [content, id]
  );
  return result;
};

export const deleteComment = async (id) => {
  const [result] = await db.execute("DELETE FROM comments WHERE id = ?", [id]);
  return result;
};
