import express from 'express';
import { getUsers, getUserById, updateUserRole } from '../controllers/userController.js';
import { authenticate, authorize , isAdmin} from '../middleware/auth.js';
import { registerUserByAdmin } from '../controllers/userController.js'; // Assuming createUser is defined in userController

const router = express.Router();

router.use(authenticate); // All user routes require authentication

router.post('/', authorize('admin'), registerUserByAdmin); // Admin creates user
router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id/role', authorize('admin'), updateUserRole);

router.post('/admin/register', authenticate, isAdmin, registerUserByAdmin);

export default router;