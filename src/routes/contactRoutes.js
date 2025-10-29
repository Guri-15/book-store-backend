import express from "express";
import { contactValidation } from "../validators/contactValidator.js";
import validateRequest from "../middlewares/validateRequest.js";
import {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

// 📨 Create
router.post("/", contactValidation, validateRequest, createContact);

// 📋 Get all
router.get("/", getContacts);

// 🔍 Get by ID
router.get("/:id", getContactById);

// ✏️ Update
router.put("/:id", contactValidation, validateRequest, updateContact);

// ❌ Delete
router.delete("/:id", deleteContact);

export default router;
