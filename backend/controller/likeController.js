
import * as LikeModel from "../models/Like.js";
import { createNotification } from "./notificationController.js";
import db from "../database/db.js";

export const like = async (req, res) => {
  const { id } = req.params;
  try {
    // Obtener el dueño del post
    const [[post]] = await db.execute("SELECT user_id FROM posts WHERE id = ?", [id]);
    await LikeModel.createLike({ postId: id, userId: req.user.id });
    const rows = await LikeModel.findLikesByPostId(id);
    const likes = rows.length;
    const user_liked = rows.some(like => like.user_id === req.user.id);
    return res.status(200).json({ message: "Like actualizado", likes, user_liked });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getLike = async (req, res) => {
  const { id } = req.params;
  try {
    const rows = await LikeModel.findLikesByPostId(id);
    // Saber si el usuario ya dio like
    const userLiked = rows.some(like => like.user_id === req.user.id);
    res.status(200).json({ likes: rows.length, user_liked: userLiked });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const deleteLike = async (req, res) => {
  const { id } = req.params;
  try {
    await LikeModel.deleteLike(id, req.user.id);
    const rows = await LikeModel.findLikesByPostId(id);
    const likes = rows.length;
    const user_liked = rows.some(like => like.user_id === req.user.id);
    res.status(200).json({ message: "Like eliminado correctamente", likes, user_liked });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};