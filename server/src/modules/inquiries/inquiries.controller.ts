import { Request, Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { createNotification } from '../notifications/notification.service';
import { NotificationType, UserRole } from '@prisma/client';

export const createInquiry = async (req: Request, res: Response) => {
  try {
    const { propertyId, name, email, phone, message } = req.body;

    if (!propertyId || !name || !email || !phone || !message) {
      return res.status(400).json({ message: 'All inquiry fields are required' });
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        propertyId,
        name,
        email,
        phone,
        message,
      },
    });

    // Notify the agent or owner of the property
    const notifyUserId = property.agentId || property.ownerId;
    if (notifyUserId) {
      await createNotification({
        userId: notifyUserId,
        title: 'New Property Inquiry',
        message: `New inquiry from ${name} on "${property.title}": "${message.slice(0, 50)}..."`,
        type: NotificationType.SYSTEM,
        link: `/dashboard/leads`, // Redirects to leads/appointments page
      });
    }

    return res.status(201).json({
      message: 'Inquiry submitted successfully',
      inquiry,
    });
  } catch (error) {
    console.error('Create inquiry error:', error);
    return res.status(500).json({ message: 'Internal server error submitting inquiry' });
  }
};

export const listInquiries = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    let inquiries;

    if (req.user.role === UserRole.ADMIN) {
      // Admins see all inquiries
      inquiries = await prisma.inquiry.findMany({
        include: {
          property: {
            select: { id: true, title: true, address: true, ownerId: true, agentId: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      // Agents and Owners see inquiries matching properties they are associated with
      inquiries = await prisma.inquiry.findMany({
        where: {
          property: {
            OR: [
              { ownerId: req.user.id },
              { agentId: req.user.id },
            ],
          },
        },
        include: {
          property: {
            select: { id: true, title: true, address: true, ownerId: true, agentId: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });
    }

    return res.json(inquiries);
  } catch (error) {
    console.error('List inquiries error:', error);
    return res.status(500).json({ message: 'Internal server error listing inquiries' });
  }
};
