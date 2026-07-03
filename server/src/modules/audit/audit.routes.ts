import { Router } from 'express';
import { listAuditLogs } from './audit.controller';
import { authenticate, authorize } from '../../middleware/auth';
import { UserRole } from '@estatehub/shared';

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN));

router.get('/', listAuditLogs);

export default router;
