import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import * as commentController from "../controller/commentController.js";

const router = express.Router();

router.get("/comment/:id", authMiddleWare, commentController.getCommentsByPost);
router.post("/comment/:id", authMiddleWare, commentController.postCommnetPost);
router.post("/likecomment", authMiddleWare, commentController.commentLike);
router.delete("/likecomment/:id", authMiddleWare, commentController.deleteLikeComment);
router.post("/comment/:postId/reply/:commentId", authMiddleWare, commentController.replyToComment);
router.get("/comment/replies/:commentId", authMiddleWare, commentController.getRepliesByComment);
router.put("/comment/:id", authMiddleWare, commentController.updateComment);
router.delete("/comment/:id", authMiddleWare, commentController.deleteComment);

export default router;