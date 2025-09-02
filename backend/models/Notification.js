import db from "../database/db.js";

export const findAllNotifications = async () => {
  const [rows] = await db.execute("SELECT * FROM notifications");
  return rows;
};

export const findNotificationById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM notifications WHERE id = ?", [id]);
  return rows[0];
};

export const findNotificationsByUserId = async (userId) => {
  const [rows] = await db.execute(`
    SELECT n.*, u.name as actor_name, u.lastname as actor_lastname
    FROM notifications n
    LEFT JOIN users u ON n.actor_id = u.id
    WHERE n.user_id = ?
    ORDER BY n.created_at DESC
  `, [userId]);
  return rows;
};

export const createNotification = async ({ userId, actorId, postId = null, commentId = null, type, description = null }) => {
  const [result] = await db.execute(
    "INSERT INTO notifications (user_id, actor_id, post_id, comment_id, type, description) VALUES (?, ?, ?, ?, ?, ?)",
    [userId, actorId, postId, commentId, type, description]
  );
  return result;
};

export const markNotificationRead = async (id, userId) => {
  const [result] = await db.execute(
    "UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?",
    [id, userId]
  );
  return result;
};

export const markAllRead = async (userId) => {
  const [result] = await db.execute(
    "UPDATE notifications SET is_read = 1 WHERE user_id = ?",
    [userId]
  );
  return result;
};

export const deleteNotification = async (id) => {
  const [result] = await db.execute("DELETE FROM notifications WHERE id = ?", [id]);
  return result;
};
