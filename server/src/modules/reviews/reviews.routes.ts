import { Router } from 'express';
import { listReviews, createReview } from './reviews.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.get('/', listReviews);
router.post('/', authenticate, createReview);

export default router;
