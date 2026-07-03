import { Router } from 'express';
import { createInquiry, listInquiries } from './inquiries.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

// Public route to submit an inquiry
router.post('/', createInquiry);

// Protected route to list inquiries (available to Admin, Agent, Owner)
router.get('/', authenticate, listInquiries);

export default router;
