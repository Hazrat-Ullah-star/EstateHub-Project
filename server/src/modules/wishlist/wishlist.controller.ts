import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';

export const listWishlist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const wishlist = await prisma.wishlist.findMany({
      where: { userId: req.user.id },
      include: { property: true },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(wishlist);
  } catch (error) {
    console.error('List wishlist error:', error);
    return res.status(500).json({ message: 'Internal server error fetching wishlist' });
  }
};

export const addToWishlist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { propertyId } = req.body;
    if (!propertyId) {
      return res.status(400).json({ message: 'propertyId is required' });
    }

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const existing = await prisma.wishlist.findUnique({
      where: { userId_propertyId: { userId: req.user.id, propertyId } },
    });
    if (existing) {
      return res.status(400).json({ message: 'Property already in wishlist' });
    }

    const item = await prisma.wishlist.create({
      data: { userId: req.user.id, propertyId },
      include: { property: true },
    });

    return res.status(201).json({
      message: 'Property added to wishlist',
      item,
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return res.status(500).json({ message: 'Internal server error adding to wishlist' });
  }
};

export const removeFromWishlist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { propertyId } = req.params;

    const item = await prisma.wishlist.findUnique({
      where: { userId_propertyId: { userId: req.user.id, propertyId } },
    });
    if (!item) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    await prisma.wishlist.delete({
      where: { userId_propertyId: { userId: req.user.id, propertyId } },
    });

    return res.json({ message: 'Property removed from wishlist' });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return res.status(500).json({ message: 'Internal server error removing from wishlist' });
  }
};
