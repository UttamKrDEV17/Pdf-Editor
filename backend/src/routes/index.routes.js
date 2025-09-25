import express from 'express';
import AuthRoutes from './auth.routes.js';

const router = express.Router();

router.get('/v1', AuthRoutes);

export default router;

