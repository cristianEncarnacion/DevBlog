import express from "express";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import * as categoryController from "../controller/categoryController.js";

const router = express.Router();

router.get("/categories", authMiddleWare, categoryController.getCategories);
router.get("/categoriesUser", authMiddleWare, categoryController.getCategoriesByUserId);
router.post("/createCategory", authMiddleWare, categoryController.createCategories);
router.put("/updateCategory/:id", authMiddleWare, categoryController.updateCategoies);
router.delete("/deleteCategory/:id", authMiddleWare, categoryController.deleteCategory);

export default router;