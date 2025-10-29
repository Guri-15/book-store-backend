import express from "express";
import {
  registerUser,
  getUsers,
} from "../controllers/userController.js";

const router = express.Router();

// ✅ Define your routes here
router.post("/", registerUser); // POST /api/users
router.get("/", getUsers);      // GET /api/users

export default router;
