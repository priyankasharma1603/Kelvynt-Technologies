import crypto from 'crypto';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  ALLOWED_ATTACHMENT_MIMES,
  MAX_ATTACHMENT_BYTES,
  validateAttachmentMagicBytes,
} from '@/lib/validation/schemas';
import { env } from '../config/env';

export const projectAttachmentUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_ATTACHMENT_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_ATTACHMENT_EXTENSIONS.has(ext) || !ALLOWED_ATTACHMENT_MIMES.has(file.mimetype)) {
      cb(
        new Error(
          'Unsupported attachment type. Only PDF, DOC, DOCX, PNG, JPG, and WEBP files up to 5 MB are allowed.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

export async function saveValidatedAttachment(file: Express.Multer.File): Promise<{
  originalName: string;
  storedFileName: string;
  mimeType: string;
  sizeBytes: number;
  data: Buffer;
}> {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_ATTACHMENT_EXTENSIONS.has(ext) || !ALLOWED_ATTACHMENT_MIMES.has(file.mimetype)) {
    throw new Error('Unsupported attachment file type.');
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    throw new Error('Attachment exceeds maximum size limit of 5 MB.');
  }
  if (!validateAttachmentMagicBytes(file.buffer, ext)) {
    throw new Error('Attachment file content does not match its declared file extension.');
  }

  const safeOriginal = path
    .basename(file.originalname || 'attachment')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 100);
  const storedFileName = `${crypto.randomUUID()}${ext}`;

  // Best-effort local disk copy for self-hosted/VPS setups; serverless hosts persist via MongoDB Buffer.
  try {
    await fs.promises.mkdir(env.uploadsDir, { recursive: true });
    const destinationPath = path.join(env.uploadsDir, storedFileName);
    await fs.promises.writeFile(destinationPath, file.buffer, { flag: 'wx' });
  } catch (diskErr) {
    if (env.nodeEnv !== 'test') {
      console.warn('[Upload] Skipped local disk write (ephemeral/read-only filesystem):', diskErr);
    }
  }

  return {
    originalName: safeOriginal,
    storedFileName,
    mimeType: file.mimetype,
    sizeBytes: file.size,
    data: Buffer.from(file.buffer),
  };
}
