import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { NotificationType } from '@prisma/client';

export const getNotifications = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { category, unreadOnly } = req.query;
    const where: {
      userId: string;
      type?: NotificationType;
      read?: boolean;
    } = { userId: req.user.id };

    if (category && typeof category === 'string' && category !== 'ALL') {
      where.type = category as NotificationType;
    }

    if (unreadOnly === 'true') {
      where.read = false;
    }

    const notifications = await prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.json(notifications);
  } catch (error) {
    console.error('Get notifications error:', error);
    return res.status(500).json({ message: 'Internal server error fetching notifications feed' });
  }
};

export const getUnreadCount = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const count = await prisma.notification.count({
      where: { userId: req.user.id, read: false },
    });

    return res.json({ count });
  } catch (error) {
    console.error('Get unread count error:', error);
    return res.status(500).json({ message: 'Internal server error fetching unread count' });
  }
};

export const markAsRead = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const notification = await prisma.notification.findUnique({ where: { id } });
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    if (notification.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to read this notification' });
    }

    const updatedNotification = await prisma.notification.update({
      where: { id },
      data: { read: true },
    });

    return res.json({
      message: 'Notification marked as read',
      notification: updatedNotification,
    });
  } catch (error) {
    console.error('Mark read notification error:', error);
    return res.status(500).json({ message: 'Internal server error processing notification update' });
  }
};

export const markAllAsRead = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    await prisma.notification.updateMany({
      where: { userId: req.user.id, read: false },
      data: { read: true },
    });

    return res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Mark all read error:', error);
    return res.status(500).json({ message: 'Internal server error marking notifications as read' });
  }
};

export const getPreferences = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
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

    return res.json({
      pushEnabled: user.pushEnabled,
      emailBooking: user.emailBooking,
      emailChat: user.emailChat,
      emailListing: user.emailListing,
      emailPrice: user.emailPrice,
      emailOffer: user.emailOffer,
      emailNews: user.emailNews,
    });
  } catch (error) {
    console.error('Get notification preferences error:', error);
    return res.status(500).json({ message: 'Internal server error fetching notification preferences' });
  }
};

export const updatePreferences = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const {
      pushEnabled,
      emailBooking,
      emailChat,
      emailListing,
      emailPrice,
      emailOffer,
      emailNews,
    } = req.body;

    const updateData: Record<string, boolean> = {};
    if (typeof pushEnabled === 'boolean') updateData.pushEnabled = pushEnabled;
    if (typeof emailBooking === 'boolean') updateData.emailBooking = emailBooking;
    if (typeof emailChat === 'boolean') updateData.emailChat = emailChat;
    if (typeof emailListing === 'boolean') updateData.emailListing = emailListing;
    if (typeof emailPrice === 'boolean') updateData.emailPrice = emailPrice;
    if (typeof emailOffer === 'boolean') updateData.emailOffer = emailOffer;
    if (typeof emailNews === 'boolean') updateData.emailNews = emailNews;

    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: updateData,
      select: {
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
      message: 'Notification preferences updated',
      preferences: user,
    });
  } catch (error) {
    console.error('Update notification preferences error:', error);
    return res.status(500).json({ message: 'Internal server error updating notification preferences' });
  }
};
