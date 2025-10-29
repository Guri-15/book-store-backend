import { body } from "express-validator";

export const contactValidation = [
    body("name")
        .notEmpty().withMessage("Name is required")
        .isLength({ min: 2 }).withMessage("Name must be at least 2 characters long"),

    body("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please enter a valid email"),

    body("message")
        .notEmpty().withMessage("Message is required")
        .isLength({ min: 10 }).withMessage("Message must be at least 10 characters long"),
];
