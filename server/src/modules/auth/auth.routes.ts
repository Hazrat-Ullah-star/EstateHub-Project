import { Router } from 'express';
import { register, login, getMe, forgotPassword, verifyOTP, verifySession, logout } from './auth.controller';
import { registerSchema, loginSchema } from './auth.schemas';
import { validate } from '../../middleware/validate';
import { authenticate } from '../../middleware/auth';
import { loginLimiter, registerLimiter, otpLimiter } from '../../middleware/rateLimit';
import { generateToken } from '../../middleware/csrf';

const router = Router();

router.get('/csrf-token', (req, res) => {
  const csrfToken = generateToken(req, res);
  res.json({ csrfToken });
});

router.post('/register', registerLimiter, validate(registerSchema), register);
router.post('/login', loginLimiter, validate(loginSchema), login);
router.get('/me', authenticate, getMe);
router.get('/verify', authenticate, verifySession);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', otpLimiter, verifyOTP);
router.post('/logout', authenticate, logout);

export default router;
