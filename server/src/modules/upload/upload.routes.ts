import { Router } from 'express';
import { uploadSingleFile, uploadMultipleFiles } from './upload.controller';
import { uploadMiddleware, validateFileMagicBytes } from '../documents/upload.middleware';
import { authenticate } from '../../middleware/auth';

const router = Router();

// Apply auth to all upload operations
router.use(authenticate);

// Endpoint for single image/avatar upload
router.post('/single', uploadMiddleware.single('file'), validateFileMagicBytes, uploadSingleFile);

// Endpoint for multiple property images/documents upload
router.post('/multiple', uploadMiddleware.array('files', 15), uploadMultipleFiles);

export default router;
