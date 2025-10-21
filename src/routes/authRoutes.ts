import { Router } from 'express';
import { registerUser, loginUser } from '../controller/authController';
import { authMiddleware } from '../middleware/authMiddleware';
import { checkRole } from '../middleware/roleMiddleware';

const router = Router();
router.post('/register', authMiddleware, checkRole(['admin']), registerUser);

router.post('/login', loginUser);

export default router;
