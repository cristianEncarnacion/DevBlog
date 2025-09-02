import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import * as likesController from "../controller/likeController.js";

const router = express.Router();

router.post("/like/:id", authMiddleWare, likesController.like);
router.get("/like/:id", authMiddleWare, likesController.getLike);
router.delete("/like/:id", authMiddleWare, likesController.deleteLike);

export default router;