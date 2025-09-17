import { Router } from "express";
import {
  listArticles, getArticle, createArticle, updateArticle, deleteArticle
} from "../controllers/articleController.js";

const router = Router();
router.get("/", listArticles);
router.get("/:id", getArticle);
router.post("/", createArticle);
router.patch("/:id", updateArticle);
router.delete("/:id", deleteArticle);
export default router;
