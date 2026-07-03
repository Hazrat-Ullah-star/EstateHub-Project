import { Router } from 'express';
import { chatWithAI } from './ai.controller';

const router = Router();

// Endpoint for platform-wide AI Chatbot
router.post('/chat', chatWithAI);

export default router;
