import { Router } from 'express';
import {
  createTicket,
  listMyTickets,
  listAllTickets,
  updateTicketStatus,
} from './support.controller';
import { authenticate, authorize } from '../../middleware/auth';
import { UserRole } from '@estatehub/shared';

const router = Router();

router.use(authenticate);

router.post('/', createTicket);
router.get('/all', authorize(UserRole.ADMIN), listAllTickets);
router.get('/', listMyTickets);
router.patch('/:id/status', authorize(UserRole.ADMIN), updateTicketStatus);

export default router;
