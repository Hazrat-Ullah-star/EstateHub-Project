import { Request, Response, NextFunction } from 'express';
import { fromBuffer } from 'file-type';
import multer from 'multer';

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
];

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(new Error('File type not allowed'));
    }
    cb(null, true);
  },
});

export const validateFileMagicBytes = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.file) return next();
  try {
    const type = await fromBuffer(req.file.buffer);
    if (!type || !ALLOWED_MIME_TYPES.includes(type.mime)) {
      return res.status(400).json({ message: 'Invalid file content based on magic bytes' });
    }
    next();
  } catch (err) {
    return res.status(500).json({ message: 'Error validating file magic bytes' });
  }
};
