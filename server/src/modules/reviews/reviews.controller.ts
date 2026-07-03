import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';

export const listReviews = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { targetId } = req.query;

    if (!targetId || typeof targetId !== 'string') {
      return res.status(400).json({ message: 'targetId query parameter is required' });
    }

    const reviews = await prisma.review.findMany({
      where: { targetId },
      include: {
        user: { select: { id: true, name: true, profileImage: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(reviews);
  } catch (error) {
    console.error('List reviews error:', error);
    return res.status(500).json({ message: 'Internal server error fetching reviews' });
  }
};

export const createReview = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { targetId, rating, comment } = req.body;

    if (!targetId || rating === undefined || !comment) {
      return res.status(400).json({ message: 'targetId, rating, and comment are required' });
    }

    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'rating must be a number between 1 and 5' });
    }

    // Prevent duplicate reviews: one review per user per target
    const existing = await prisma.review.findFirst({
      where: { userId: req.user.id, targetId },
    });
    if (existing) {
      return res.status(409).json({ message: 'You have already submitted a review for this listing or agent.' });
    }

    // Verify user has a completed booking/interaction with the target
    const completedBooking = await prisma.booking.findFirst({
      where: {
        userId: req.user.id,
        status: 'COMPLETED',
        OR: [
          { propertyId: targetId },
          { agentId: targetId },
          { property: { ownerId: targetId } }
        ]
      }
    });

    if (!completedBooking) {
      return res.status(403).json({ message: 'Only clients with a completed visit booking for this property or agent can submit a review.' });
    }

    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        targetId,
        rating,
        comment,
      },
      include: {
        user: { select: { id: true, name: true, profileImage: true } },
      },
    });

    return res.status(201).json({
      message: 'Review submitted successfully',
      review,
    });
  } catch (error) {
    console.error('Create review error:', error);
    return res.status(500).json({ message: 'Internal server error creating review' });
  }
};
