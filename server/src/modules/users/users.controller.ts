import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { UserRole, PropertyStatus } from '@prisma/client';

export const listUsers = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { role } = req.query;
    const filter: any = {};

    if (role) {
      filter.role = role as UserRole;
    }

    const users = await prisma.user.findMany({
      where: filter,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        isVerified: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(users);
  } catch (error) {
    console.error('List users error:', error);
    return res.status(500).json({ message: 'Internal server error fetching users list' });
  }
};

export const updateUserProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name, phone, profileImage, isVerified,
      pushEnabled, emailBooking, emailChat, emailListing, emailPrice, emailOffer, emailNews
    } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Auth check: only user themselves or an Admin can edit profiles
    const isSelf = req.user.id === id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isSelf && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to edit this profile' });
    }

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (profileImage !== undefined) updateData.profileImage = profileImage;
    if (pushEnabled !== undefined) updateData.pushEnabled = pushEnabled;
    if (emailBooking !== undefined) updateData.emailBooking = emailBooking;
    if (emailChat !== undefined) updateData.emailChat = emailChat;
    if (emailListing !== undefined) updateData.emailListing = emailListing;
    if (emailPrice !== undefined) updateData.emailPrice = emailPrice;
    if (emailOffer !== undefined) updateData.emailOffer = emailOffer;
    if (emailNews !== undefined) updateData.emailNews = emailNews;

    // Only admins can change verification status
    if (isVerified !== undefined) {
      if (isAdmin) {
        updateData.isVerified = isVerified;
      } else {
        return res.status(403).json({ message: 'Only Admins can verify users' });
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        profileImage: true,
        isVerified: true,
        pushEnabled: true,
        emailBooking: true,
        emailChat: true,
        emailListing: true,
        emailPrice: true,
        emailOffer: true,
        emailNews: true,
      },
    });

    return res.json({
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({ message: 'Internal server error updating profile' });
  }
};

export const getAdminStats = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    // Month boundaries for current-month revenue
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const [
      totalUsers,
      activeListings,
      pendingListings,
      totalBookings,
      payments,
    ] = await prisma.$transaction([
      prisma.user.count(),
      prisma.property.count({ where: { status: PropertyStatus.LIVE } }),
      prisma.property.count({ where: { status: PropertyStatus.PENDING } }),
      prisma.booking.count(),
      prisma.payment.findMany({
        where: {
          status: 'COMPLETED',
          createdAt: {
            gte: startOfMonth,
            lt: startOfNextMonth,
          },
        },
        select: { amount: true },
      }),
    ]);

    const monthlyRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    return res.json({
      totalUsers,
      activeListings,
      pendingListings,
      monthlyRevenue,
      totalBookings,
    });
  } catch (error) {
    console.error('Get admin stats error:', error);
    return res.status(500).json({ message: 'Internal server error fetching admin stats' });
  }
};

export const deleteUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Prevent admin from deleting themselves
    if (req.user.id === id) {
      return res.status(400).json({ message: 'You cannot delete your own account through this endpoint' });
    }

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'User not found' });
    }

    await prisma.user.delete({ where: { id } });

    return res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({ message: 'Internal server error deleting user' });
  }
};
