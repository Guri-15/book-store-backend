//implement all routes here
import express from 'express';
import userRoutes from './userRoutes.js';

import bookRoutes from './bookRoutes.js';
import orderRoutes from './orderRoutes.js';
import blogRoutes from './blogRoutes.js';
import contactRoutes from './contactRoutes.js';
import authRouter from './auth.js';
const router = express.Router();

router.use('/users', userRoutes);
router.use('/auth', authRouter);
router.use('/books', bookRoutes);
router.use('/orders', orderRoutes);
router.use('/blogs', blogRoutes);
router.use('/contacts', contactRoutes);
export default router;