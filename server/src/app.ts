import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import { env } from './config/env';
import adminRoutes from './routes/adminRoutes';
import authRoutes from './routes/authRoutes';
import enquiryRoutes from './routes/enquiryRoutes';
import publicRoutes from './routes/publicRoutes';

export function createExpressApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'same-site' },
    })
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || env.allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  app.get('/api/v1/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'kelvynt-corporate-api',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/v1/public', publicRoutes);
  app.use('/api/v1/enquiries', enquiryRoutes);
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/admin', adminRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (env.nodeEnv !== 'test') {
      console.error('[ExpressAPI Error]', err);
    }
    const status =
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      typeof (err as { status: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;

    res.status(status).json({
      error: status >= 500 ? 'An unexpected server error occurred.' : (err as Error).message,
    });
  });

  return app;
}
