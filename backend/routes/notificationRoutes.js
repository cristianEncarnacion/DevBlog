import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import * as notificationController from "../controller/notificationController.js";

const router = express.Router();

router.get("/notifications", authMiddleWare, notificationController.getNotifications);
router.post("/notifications/read/:id", authMiddleWare, notificationController.markNotificationRead);
router.post("/notifications/read-all", authMiddleWare, notificationController.markAllRead);
router.get("/notifications/unread-count", authMiddleWare, notificationController.getUnreadCount);

export default router;


