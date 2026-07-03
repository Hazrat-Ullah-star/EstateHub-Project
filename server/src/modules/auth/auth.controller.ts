import { Request, Response } from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { createAuditLog, getClientIp } from '../audit/audit.service';
import { generateToken } from '../../middleware/csrf';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, phone, profileImage } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        phone,
        profileImage,
        isVerified: false, // OTP validation placeholder
      },
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    await createAuditLog({
      userId: user.id,
      action: 'USER_REGISTER',
      details: `User registered: ${user.email}`,
      ipAddress: getClientIp(req),
    });

    return res.status(201).json({
      message: 'Registration successful! Verification email sent (simulated).',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        profileImage: user.profileImage,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        pushEnabled: user.pushEnabled,
        emailBooking: user.emailBooking,
        emailChat: user.emailChat,
        emailListing: user.emailListing,
        emailPrice: user.emailPrice,
        emailOffer: user.emailOffer,
        emailNews: user.emailNews,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Internal server error during registration' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    if (role && user.role !== role) {
      return res.status(400).json({ message: 'The selected role does not match this account\'s registered role' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    await createAuditLog({
      userId: user.id,
      action: 'USER_LOGIN',
      details: `User logged in: ${user.email}`,
      ipAddress: getClientIp(req),
    });

    return res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        profileImage: user.profileImage,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        pushEnabled: user.pushEnabled,
        emailBooking: user.emailBooking,
        emailChat: user.emailChat,
        emailListing: user.emailListing,
        emailPrice: user.emailPrice,
        emailOffer: user.emailOffer,
        emailNews: user.emailNews,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal server error during login' });
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        isVerified: true,
        createdAt: true,
        pushEnabled: true,
        emailBooking: true,
        emailChat: true,
        emailListing: true,
        emailPrice: true,
        emailOffer: true,
        emailNews: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  } catch (error) {
    console.error('getMe error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    // Mock implementation for Phase 2
    return res.json({ message: 'If that email exists, a password reset link has been sent.' });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({ message: 'Email and verification code are required' });
    }

    // Development OTP: accept 123456 or any 6-digit code
    if (!/^\d{6}$/.test(code)) {
      return res.status(400).json({ message: 'Invalid verification code format' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { isVerified: true },
    });

    return res.json({ message: 'OTP verified successfully. Your account is now verified.' });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const verifySession = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Invalid session' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        isVerified: true,
        createdAt: true,
        pushEnabled: true,
        emailBooking: true,
        emailChat: true,
        emailListing: true,
        emailPrice: true,
        emailOffer: true,
        emailNews: true,
      },
    });

    if (!user) {
      return res.status(401).json({ message: 'Invalid session' });
    }

    return res.json({ message: 'Valid session', user });
  } catch (error) {
    console.error('verifySession error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const logout = (_req: Request, res: Response) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  });
  return res.json({ message: 'Logged out successfully' });
};

export const getCsrfToken = (req: Request, res: Response) => {
  const token = generateToken(req, res);
  return res.json({ csrfToken: token });
};
