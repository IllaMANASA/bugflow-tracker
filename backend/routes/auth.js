import express from 'express';
import { register, login, getProfile } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/auth.js';
const router = express.Router();
router.post('/register', authenticate, authorize('admin'), register);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);

export default router;