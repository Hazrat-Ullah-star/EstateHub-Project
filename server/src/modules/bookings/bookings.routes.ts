import { Router } from 'express';
import {
  createBooking,
  listBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
} from './bookings.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', createBooking);
router.get('/', listBookings);
router.get('/:id', getBookingById);
router.patch('/:id/status', updateBookingStatus);
router.delete('/:id', cancelBooking);

export default router;
