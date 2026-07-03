import { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const UPLOAD_DIR = path.join(__dirname, '../../../public/uploads');

// Ensure the upload directory exists
const ensureUploadDir = async () => {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating upload directory:', err);
  }
};

export const uploadSingleFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    await ensureUploadDir();

    const fileExtension = path.extname(req.file.originalname);
    const uniqueFileName = `${crypto.randomUUID()}${fileExtension}`;
    const filePath = path.join(UPLOAD_DIR, uniqueFileName);

    await fs.writeFile(filePath, req.file.buffer);

    const fileUrl = `/uploads/${uniqueFileName}`;

    return res.status(200).json({
      message: 'File uploaded successfully',
      url: fileUrl,
      name: req.file.originalname,
    });
  } catch (error) {
    console.error('Single file upload error:', error);
    return res.status(500).json({ message: 'Internal server error during upload' });
  }
};

export const uploadMultipleFiles = async (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    await ensureUploadDir();

    const uploadedFiles = [];

    for (const file of files) {
      const fileExtension = path.extname(file.originalname);
      const uniqueFileName = `${crypto.randomUUID()}${fileExtension}`;
      const filePath = path.join(UPLOAD_DIR, uniqueFileName);

      await fs.writeFile(filePath, file.buffer);

      const fileUrl = `/uploads/${uniqueFileName}`;
      uploadedFiles.push({
        url: fileUrl,
        name: file.originalname,
      });
    }

    return res.status(200).json({
      message: 'Files uploaded successfully',
      files: uploadedFiles,
    });
  } catch (error) {
    console.error('Multiple files upload error:', error);
    return res.status(500).json({ message: 'Internal server error during upload' });
  }
};
