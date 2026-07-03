import { Router } from 'express';
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  restoreProperty,
  approveProperty,
  rejectProperty,
  getPropertyStatusLog,
} from './properties.controller';
import { authenticate, authorize, optionalAuthenticate } from '../../middleware/auth';
import { UserRole } from '@estatehub/shared';

const router = Router();

// Public routes — optionalAuthenticate attaches req.user when a valid token is
// present without blocking anonymous access. This allows status-based scoping
// (agent sees only own listings, public sees only LIVE listings, etc.)
router.get('/', optionalAuthenticate, getAllProperties);
router.get('/status-log/:propertyId', authenticate, authorize(UserRole.ADMIN, UserRole.AGENT, UserRole.OWNER), getPropertyStatusLog);
router.get('/:id', optionalAuthenticate, getPropertyById);

// Protected editing endpoints (Restricted to Agent, Owner, or Admin)
router.post('/', authenticate, authorize(UserRole.AGENT, UserRole.OWNER, UserRole.ADMIN), createProperty);
router.put('/:id', authenticate, authorize(UserRole.AGENT, UserRole.OWNER, UserRole.ADMIN), updateProperty);
router.patch('/:id', authenticate, authorize(UserRole.AGENT, UserRole.OWNER, UserRole.ADMIN), updateProperty);
router.delete('/:id', authenticate, authorize(UserRole.AGENT, UserRole.OWNER, UserRole.ADMIN), deleteProperty);
router.post('/:id/restore', authenticate, authorize(UserRole.AGENT, UserRole.OWNER, UserRole.ADMIN), restoreProperty);

// Admin-only listing workflow actions
router.patch('/:id/approve', authenticate, authorize(UserRole.ADMIN), approveProperty);
router.patch('/:id/reject', authenticate, authorize(UserRole.ADMIN), rejectProperty);

export default router;
