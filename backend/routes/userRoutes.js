import express from "express";
import * as userController from "../controller/userController.js";
import { authMiddleWare } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", userController.createUser);
router.post("/login", userController.login);
router.put("/update", authMiddleWare, userController.updateUser);
router.get("/user", authMiddleWare, userController.getUser);
router.post("/change-password", userController.changePassword);

export default router;