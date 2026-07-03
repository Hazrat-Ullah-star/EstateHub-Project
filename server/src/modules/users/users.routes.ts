import { Router } from 'express';
import { listUsers, updateUserProfile, getAdminStats, deleteUser } from './users.controller';
import { getMe } from '../auth/auth.controller';
import { authenticate, authorize } from '../../middleware/auth';
import { UserRole } from '@estatehub/shared';

const router = Router();

router.use(authenticate);

router.get('/me', getMe);
router.get('/admin/stats', authorize(UserRole.ADMIN), getAdminStats);
// Only ADMIN should see the full user list — Owners don't need raw PII on all users
router.get('/', authorize(UserRole.ADMIN), listUsers);
router.patch('/:id', updateUserProfile);
router.delete('/:id', authorize(UserRole.ADMIN), deleteUser);

export default router;
