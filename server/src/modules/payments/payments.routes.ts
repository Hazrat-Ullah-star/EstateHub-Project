import { Router } from 'express';
import { simulatePayment, getPaymentsHistory } from './payments.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/simulate', simulatePayment);
router.get('/history', getPaymentsHistory);

export default router;
