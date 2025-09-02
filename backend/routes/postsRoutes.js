import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import * as postController from "../controller/postController.js";

const router = express.Router();

// Endpoint de estadísticas globales
router.get("/stats/global", postController.getGlobalStats);

router.get("/posts", authMiddleWare, postController.getPosts);
router.get("/posts/:id", authMiddleWare, postController.getPostsById);
router.post("/createPost", authMiddleWare, postController.createPostByUserId);
router.post("/posts/:id/view", authMiddleWare, postController.registerPostView);
router.get("/posts-top", authMiddleWare, postController.getTopPosts);
router.put("/posts/:id", authMiddleWare, postController.updatePost);
router.delete("/posts/:id", authMiddleWare, postController.deletePost);
router.get("/my-posts", authMiddleWare, postController.getMyPosts);

export default router;