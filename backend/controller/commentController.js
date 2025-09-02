import * as CommentModel from "../models/Comment.js";
import * as CommentLikeModel from "../models/CommentLike.js";
import { createNotification } from "./notificationController.js";
import db from "../database/db.js";

export const postCommnetPost = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ message: "Debe completar el campo de comentarios" });
  }
  try {
    const result = await CommentModel.createComment({ postId: id, userId: req.user.id, content });
    // Notificar al dueño del post
    const [postRows] = await db.execute("SELECT user_id FROM posts WHERE id = ?", [id]);
    const ownerId = postRows[0]?.user_id;
    if (ownerId && ownerId !== req.user.id) {
      try {
        // Obtener nombre del actor
        const [[actor]] = await db.execute("SELECT name, lastname FROM users WHERE id = ?", [req.user.id]);
        const actorName = actor ? `${actor.name} ${actor.lastname}` : "Alguien";
        // Solo crear notificación si el usuario que comenta NO es el dueño del post
        if (ownerId !== req.user.id) {
          await createNotification({
            userId: ownerId,
            actorId: req.user.id,
            postId: Number(id),
            type: "post_comment",
            description: `${actorName} comentó tu post`
          });
        }
      } catch (e) { console.error(e); }
    }
    res.status(200).json({ message: "Comentario agregado correctamente", comment: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getCommentsByPost = async (req, res) => {
  const { id } = req.params;
  const userId = req.user?.id || null;
  try {
    const rows = await CommentModel.findCommentsByPostId(id, userId);
    res.status(200).json({ comments: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};


// Like a comment
export const commentLike = async (req, res) => {
  const { id } = req.body; // id del comentario
  const userId = req.user.id;
  if (!id) return res.status(400).json({ error: "Falta el id del comentario" });
  try {
    await CommentLikeModel.likeComment(id, userId);
    const likes = await CommentLikeModel.countCommentLikes(id);
    res.status(200).json({ message: "Like agregado", likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

// Unlike a comment
export const deleteLikeComment = async (req, res) => {
  const { id } = req.params; // id del comentario
  const userId = req.user.id;
  if (!id) return res.status(400).json({ error: "Falta el id del comentario" });
  try {
    await CommentLikeModel.unlikeComment(id, userId);
    const likes = await CommentLikeModel.countCommentLikes(id);
    res.status(200).json({ message: "Like eliminado", likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const deleteLike = async (req, res) => {
  // Aquí deberías usar un modelo Like, pero mantengo la lógica original
  res.status(501).json({ error: "No implementado en este ejemplo" });
};

export const updateComment = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  try {
    const result = await CommentModel.updateComment(id, { content });
    res.status(200).json({ message: "Comentario actualizado", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const deleteComment = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await CommentModel.deleteComment(id);
    res.status(200).json({ message: "Comentario eliminado", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const replyToComment = async (req, res) => {
  const { postId, commentId } = req.params;
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ message: "Debe completar el campo de comentarios" });
  }
  try {
    const result = await CommentModel.createComment({ postId, userId: req.user.id, content, parentId: commentId });
    // Notificar al autor del comentario padre
    try {
      const [[ownerRow]] = await db.execute("SELECT user_id FROM comments WHERE id = ?", [commentId]);
      const ownerId = ownerRow?.user_id;
      if (ownerId && ownerId !== req.user.id) {
        await createNotification({
          userId: ownerId,
          actorId: req.user.id,
          postId: Number(postId),
          commentId: Number(commentId),
          type: "comment_reply",
          description: "Respondió tu comentario"
        });
      }
    } catch (e) { console.error(e); }
    res.status(201).json({ message: "Respuesta creada correctamente", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};

export const getRepliesByComment = async (req, res) => {
  const { commentId } = req.params;
  const userId = req.user?.id || null;
  try {
    const rows = await CommentModel.findRepliesByCommentId(commentId, userId);
    res.status(200).json({ replies: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en la base de datos" });
  }
};
