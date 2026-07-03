import { doubleCsrf } from 'csrf-csrf';
import { Request, Response, NextFunction } from 'express';

const CSRF_SECRET = process.env.CSRF_SECRET;

if (!CSRF_SECRET) {
  throw new Error('CSRF_SECRET environment variable is required');
}

export const {
  generateToken,
  doubleCsrfProtection,
  invalidCsrfTokenError,
} = doubleCsrf({
  getSecret: () => CSRF_SECRET,
  cookieName: 'x-csrf-token',
  cookieOptions: {
    sameSite: 'strict',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  },
  size: 64,
  ignoredMethods: ['GET', 'HEAD', 'OPTIONS'],
});

export const csrfErrorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
  if (error === invalidCsrfTokenError) {
    return res.status(403).json({
      error: 'invalid_csrf_token',
      message: 'Invalid CSRF token',
    });
  }
  next(error);
};
