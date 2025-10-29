import express from "express";
import * as blogController from "../controllers/blogController.js";

const router = express.Router();

router.get("/", blogController.getBlogs);           // list (with ?page=&limit=&q=&tag=)
router.get("/:id", blogController.getBlog);         // single
router.post("/", blogController.createBlog);        // create
router.put("/:id", blogController.updateBlog);      // update
router.delete("/:id", blogController.deleteBlog);   // delete

// comments
router.post("/:id/comments", blogController.postComment);

export default router;
