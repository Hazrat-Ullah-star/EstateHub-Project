import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { corsOrigin } from './config/cors';
import { globalLimiter } from './middleware/rateLimit';
import { doubleCsrfProtection, csrfErrorHandler } from './middleware/csrf';

// Route imports
import authRouter from './modules/auth/auth.routes';
import usersRouter from './modules/users/users.routes';
import propertiesRouter from './modules/properties/properties.routes';
import bookingsRouter from './modules/bookings/bookings.routes';
import chatRouter from './modules/chat/chat.routes';
import paymentsRouter from './modules/payments/payments.routes';
import notificationsRouter from './modules/notifications/notifications.routes';
import wishlistRouter from './modules/wishlist/wishlist.routes';
import articlesRouter from './modules/articles/articles.routes';
import supportRouter from './modules/support/support.routes';
import reviewsRouter from './modules/reviews/reviews.routes';
import auditRouter from './modules/audit/audit.routes';
import inquiriesRouter from './modules/inquiries/inquiries.routes';
import uploadRouter from './modules/upload/upload.routes';
import aiRouter from './modules/ai/ai.routes';
import path from 'path';


const app = express();

// Standard middlewares
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com"],
      connectSrc: ["'self'", process.env.CLIENT_URL || "http://localhost:5173"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  xFrameOptions: { action: 'deny' },
}));
app.use(cors({
  origin: corsOrigin,
  credentials: true,
}));
app.use(cookieParser());
app.use(globalLimiter);
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));
app.use(doubleCsrfProtection);

// Base health check
app.get(['/health', '/api/health'], (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// Register modular routers
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/properties', propertiesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/chat', chatRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/wishlist', wishlistRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/support', supportRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/audit', auditRouter);
app.use('/api/inquiries', inquiriesRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/ai', aiRouter);

app.use(csrfErrorHandler);

// Centralized error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled server error:', err);
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const isDev = process.env.NODE_ENV === 'development';
  res.status(status).json({
    status: 'error',
    message: isDev ? message : 'Internal server error',
    ...(isDev && { stack: err.stack }),
  });
});

export default app;
