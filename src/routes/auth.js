import express from 'express';
import {
  register,
  login,
  verifyEmailController,
  forgotPasswordController,
  resetPasswordController,
} from '../controllers/authController.js';

const authRouter = express.Router();

// Auth routes
authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.get('/verify-email/:token', verifyEmailController);
authRouter.post('/forgot-password', forgotPasswordController);
authRouter.post('/reset-password/:token', resetPasswordController);

export default authRouter;