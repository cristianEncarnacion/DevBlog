import * as NotificationModel from "../models/Notification.js";

export const createNotification = async ({ userId, actorId, postId = null, commentId = null, type, description = null }) => {
  return await NotificationModel.createNotification({ userId, actorId, postId, commentId, type, description });
};

export const getNotifications = async (req, res) => {
  const userId = req.user.id;
  try {
    const rows = await NotificationModel.findNotificationsByUserId(userId);
    res.status(200).json({ notifications: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const markNotificationRead = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;
  try {
    await NotificationModel.markNotificationRead(id, userId);
    res.status(200).json({ message: "Notificación marcada como leída" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const markAllRead = async (req, res) => {
  const userId = req.user.id;
  try {
    await NotificationModel.markAllRead(userId);
    res.status(200).json({ message: "Todas las notificaciones marcadas como leídas" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getUnreadCount = async (req, res) => {
  const userId = req.user.id;
  try {
    const rows = await NotificationModel.findNotificationsByUserId(userId);
    const unread = rows.filter(n => n.is_read === 0).length;
    res.status(200).json({ unread });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};


