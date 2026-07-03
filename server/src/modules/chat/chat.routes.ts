import { Router } from 'express';
import { sendMessage, getConversations, getMessagesByConversationId } from './chat.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/message', sendMessage);
router.get('/conversations', getConversations);
router.get('/conversations/:conversationId/messages', getMessagesByConversationId);

export default router;
