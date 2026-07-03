import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { BookingStatus, UserRole, NotificationType } from '@prisma/client';
import { createNotification } from '../notifications/notification.service';

export const createBooking = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { propertyId, date, time } = req.body;

    if (!propertyId || !date || !time) {
      return res.status(400).json({ message: 'propertyId, date, and time are required' });
    }

    // FR-10.1 business rule: booking date must be in the future
    const bookingDate = new Date(`${date}T${time}`);
    if (isNaN(bookingDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date or time format. Use YYYY-MM-DD for date and HH:MM for time.' });
    }
    if (bookingDate <= new Date()) {
      return res.status(400).json({ message: 'Booking date and time must be in the future.' });
    }

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // FR-10.3 double-booking check
    const targetAgentId = property.agentId || property.ownerId;
    if (targetAgentId) {
      const doubleBooked = await prisma.booking.findFirst({
        where: {
          date,
          time,
          status: { in: ['PENDING', 'CONFIRMED'] },
          OR: [
            { agentId: targetAgentId },
            { property: { ownerId: targetAgentId } }
          ]
        }
      });

      if (doubleBooked) {
        return res.status(400).json({ message: 'This time slot is already booked for this property/agent.' });
      }
    }

    const booking = await prisma.booking.create({
      data: {
        propertyId,
        userId: req.user.id,
        agentId: property.agentId, // link to listing agent if available
        date,
        time,
        status: BookingStatus.PENDING,
      },
    });

    // Notify agent/owner of new booking request
    const notifyUserId = property.agentId || property.ownerId;
    if (notifyUserId) {
      await createNotification({
        userId: notifyUserId,
        title: 'New Visit Scheduled',
        message: `A visitor scheduled a showing for "${property.title}" on ${date} at ${time}.`,
        type: NotificationType.BOOKING,
        link: '/dashboard',
      });
    }

    return res.status(201).json({
      message: 'Booking request sent successfully',
      booking,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    return res.status(500).json({ message: 'Internal server error scheduling booking' });
  }
};

export const listBookings = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { status, date } = req.query;

    let filter: any = {};

    if (req.user.role === UserRole.BUYER || req.user.role === UserRole.TENANT) {
      filter.userId = req.user.id;
    } else if (req.user.role === UserRole.AGENT) {
      filter.agentId = req.user.id;
    } else if (req.user.role === UserRole.OWNER) {
      filter.property = { ownerId: req.user.id };
    }
    // ADMIN sees all — no additional filter

    // Optional filters: status and date
    if (status && Object.values(BookingStatus).includes(status as BookingStatus)) {
      filter.status = status as BookingStatus;
    }
    if (date && typeof date === 'string') {
      filter.date = date;
    }

    const bookings = await prisma.booking.findMany({
      where: filter,
      include: {
        property: true,
        user: { select: { id: true, name: true, email: true, phone: true } },
        agent: { select: { id: true, name: true, email: true, phone: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(bookings);
  } catch (error) {
    console.error('List bookings error:', error);
    return res.status(500).json({ message: 'Internal server error fetching bookings' });
  }
};

export const getBookingById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        property: true,
        user: { select: { id: true, name: true, email: true, phone: true } },
        agent: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Only the booking user, agent, property owner, or admin can view
    const isUser = booking.userId === req.user.id;
    const isAgent = booking.agentId === req.user.id;
    const isOwner = booking.property.ownerId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isUser && !isAgent && !isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    return res.json(booking);
  } catch (error) {
    console.error('Get booking by id error:', error);
    return res.status(500).json({ message: 'Internal server error fetching booking' });
  }
};

export const updateBookingStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!status || !Object.values(BookingStatus).includes(status as BookingStatus)) {
      return res.status(400).json({ message: 'Valid booking status is required' });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { property: true },
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Auth validation: only assigned agent, property owner, or booking user can cancel.
    // Confirmations can only be done by agent/owner.
    const isUser = booking.userId === req.user.id;
    const isAgent = booking.agentId === req.user.id;
    const isOwner = booking.property.ownerId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isUser && !isAgent && !isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Unauthorized status transition' });
    }

    if (status === BookingStatus.CONFIRMED && !isAgent && !isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Only Agents or Owners can confirm bookings' });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status: status as BookingStatus },
    });

    const statusLabel = status.toLowerCase();
    await createNotification({
      userId: booking.userId,
      title: 'Booking Update',
      message: `Your booking for "${booking.property.title}" has been ${statusLabel}.`,
      type: NotificationType.BOOKING,
      link: `/dashboard/bookings/${id}`,
    });

    return res.json({
      message: 'Booking status updated successfully',
      booking: updatedBooking,
    });
  } catch (error) {
    console.error('Update booking error:', error);
    return res.status(500).json({ message: 'Internal server error updating booking status' });
  }
};

export const cancelBooking = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { property: true },
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Only the booking requester, agent, owner, or admin can cancel
    const isUser = booking.userId === req.user.id;
    const isAgent = booking.agentId === req.user.id;
    const isOwner = booking.property.ownerId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isUser && !isAgent && !isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === BookingStatus.CANCELLED) {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }
    if (booking.status === BookingStatus.COMPLETED) {
      return res.status(400).json({ message: 'Cannot cancel a completed booking' });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status: BookingStatus.CANCELLED },
    });

    // Notify the other party
    const notifyUserId = isUser
      ? (booking.agentId || booking.property.ownerId)
      : booking.userId;

    if (notifyUserId) {
      await createNotification({
        userId: notifyUserId,
        title: 'Booking Cancelled',
        message: `The booking for "${booking.property.title}" on ${booking.date} at ${booking.time} has been cancelled.`,
        type: NotificationType.BOOKING,
        link: '/dashboard/bookings',
      });
    }

    return res.json({
      message: 'Booking cancelled successfully',
      booking: updatedBooking,
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    return res.status(500).json({ message: 'Internal server error cancelling booking' });
  }
};
