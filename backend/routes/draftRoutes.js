import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import {
  createDraft,
  getMyDrafts,
  getDraftById,
  updateDraft,
  publishDraft,
  deleteDraft
} from "../controller/draftController.js";

const router = express.Router();

router.post("/", authMiddleWare, createDraft);
router.get("/", authMiddleWare, getMyDrafts);
router.get("/:id", authMiddleWare, getDraftById);
router.put("/:id", authMiddleWare, updateDraft);
router.post("/:id/publish", authMiddleWare, publishDraft);
router.delete("/:id", authMiddleWare, deleteDraft);

export default router;
