import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { PropertyPurpose, PropertyStatus, UserRole, NotificationType } from '@prisma/client';
import { createNotification, notifyWishlistPriceChange } from '../notifications/notification.service';

const logStatusChange = async (propertyId: string, status: PropertyStatus, changedBy: string, notes?: string) => {
  try {
    await prisma.propertyStatusLog.create({
      data: {
        propertyId,
        status,
        changedBy,
        notes,
      },
    });
  } catch (err) {
    console.error('Failed to log property status change:', err);
  }
};

export const getAllProperties = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      search,
      type,
      purpose,
      minPrice,
      maxPrice,
      status,
      category,
      city,
      area,
      bedrooms,
      bathrooms,
      featured,
      readyForPossession,
      ownOnly,
      page,
      limit,
    } = req.query;

    const role = req.user?.role;
    const userId = req.user?.id;

    const filters: any = { deletedAt: null };

    // ── Status scoping ─────────────────────────────────────────────────────────
    // Admins can request any status freely.
    // Agents/Owners can request filtered statuses, but only for their own records.
    // Anonymous & Buyers always see only publicly-visible statuses.
    if (status && role === UserRole.ADMIN) {
      // Admin can see anything
      filters.status = status as PropertyStatus;
    } else if (status && (role === UserRole.AGENT || role === UserRole.OWNER)) {
      filters.status = status as PropertyStatus;
      // Scope to the requesting user's own properties
      if (role === UserRole.AGENT) {
        filters.agentId = userId;
      } else {
        filters.ownerId = userId;
      }
    } else {
      // Public / buyer default: only published statuses
      filters.status = {
        in: [PropertyStatus.LIVE, PropertyStatus.AVAILABLE, PropertyStatus.FEATURED, PropertyStatus.SOLD, PropertyStatus.RENTED],
      };
    }

    // ── ownOnly flag: agent/owner requests only their own listings ─────────────
    if (ownOnly === 'true' && userId) {
      if (role === UserRole.AGENT) {
        filters.agentId = userId;
        // When ownOnly is set, remove the status restriction so all statuses are visible
        delete filters.status;
      } else if (role === UserRole.OWNER) {
        filters.ownerId = userId;
        delete filters.status;
      }
    }

    // ── Additional filters ─────────────────────────────────────────────────────
    if (type) filters.type = type as string;
    if (purpose) filters.purpose = purpose as PropertyPurpose;
    if (category) filters.category = category as string;
    if (city) filters.city = { contains: city as string, mode: 'insensitive' };
    if (area) filters.area = { contains: area as string, mode: 'insensitive' };
    if (bedrooms) filters.bedrooms = parseInt(bedrooms as string);
    if (bathrooms) filters.bathrooms = parseInt(bathrooms as string);
    if (featured !== undefined) filters.featured = featured === 'true';
    if (readyForPossession !== undefined) filters.readyForPossession = readyForPossession === 'true';

    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.gte = parseFloat(minPrice as string);
      if (maxPrice) filters.price.lte = parseFloat(maxPrice as string);
    }

    if (search) {
      filters.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { address: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    // ── Pagination ─────────────────────────────────────────────────────────────
    const pageNum = page ? Math.max(1, parseInt(page as string)) : 1;
    const limitNum = limit ? Math.min(100, Math.max(1, parseInt(limit as string))) : 20;
    const skip = (pageNum - 1) * limitNum;

    const [properties, total] = await prisma.$transaction([
      prisma.property.findMany({
        where: filters,
        include: {
          owner: { select: { id: true, name: true, email: true, phone: true, profileImage: true } },
          agent: { select: { id: true, name: true, email: true, phone: true, profileImage: true } },
          propertyImages: true,
          propertyDocuments: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum,
      }),
      prisma.property.count({ where: filters }),
    ]);

    return res.json(properties);
  } catch (error) {
    console.error('Get properties error:', error);
    return res.status(500).json({ message: 'Internal server error fetching properties' });
  }
};

export const getPropertyById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, name: true, email: true, phone: true, profileImage: true } },
        agent: { select: { id: true, name: true, email: true, phone: true, profileImage: true } },
        propertyImages: true,
        propertyDocuments: true,
      },
    });

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.deletedAt !== null) {
      const role = req.user?.role;
      const userId = req.user?.id;
      const isAdmin = role === UserRole.ADMIN;
      const isOwner = property.ownerId === userId;
      const isAgent = property.agentId === userId;

      if (!isAdmin && !isOwner && !isAgent) {
        return res.status(404).json({ message: 'Property not found' });
      }
    }

    // Non-public statuses are only visible to the owner, agent, or admin
    const isPublicStatus = ([
      PropertyStatus.LIVE,
      PropertyStatus.AVAILABLE,
      PropertyStatus.FEATURED,
      PropertyStatus.SOLD,
      PropertyStatus.RENTED,
    ] as PropertyStatus[]).includes(property.status);

    if (!isPublicStatus) {
      const role = req.user?.role;
      const userId = req.user?.id;
      const isAdmin = role === UserRole.ADMIN;
      const isOwner = property.ownerId === userId;
      const isAgent = property.agentId === userId;

      if (!isAdmin && !isOwner && !isAgent) {
        return res.status(404).json({ message: 'Property not found' });
      }
    }

    return res.json(property);
  } catch (error) {
    console.error('Get property by id error:', error);
    return res.status(500).json({ message: 'Internal server error fetching property details' });
  }
};

export const createProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const {
      title,
      description,
      price,
      address,
      latitude,
      longitude,
      type,
      purpose,
      category,
      city,
      area,
      bedrooms,
      bathrooms,
      areaSize,
      featured,
      readyForPossession,
      amenities,
      images,
      videos,
      tourUrl,
      documents,
      agentId,
    } = req.body;

    const isOwner = req.user.role === UserRole.OWNER;
    const isAgent = req.user.role === UserRole.AGENT;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isOwner && !isAgent && !isAdmin) {
      return res.status(403).json({ message: 'Only Owners, Agents, or Admins can create listings' });
    }

    const initialStatus = isAdmin ? PropertyStatus.LIVE : PropertyStatus.PENDING;

    const property = await prisma.property.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        type,
        purpose: purpose as PropertyPurpose,
        category: category || null,
        city: city || null,
        area: area || null,
        bedrooms: bedrooms ? parseInt(bedrooms) : null,
        bathrooms: bathrooms ? parseInt(bathrooms) : null,
        areaSize: areaSize ? parseFloat(areaSize) : null,
        featured: featured === true || featured === 'true',
        readyForPossession: readyForPossession === true || readyForPossession === 'true',
        amenities: amenities || [],
        images: images || [],
        videos: videos || [],
        tourUrl: tourUrl || null,
        status: initialStatus,
        ownerId: isOwner ? req.user.id : (req.body.ownerId || null),
        agentId: isAgent ? req.user.id : (agentId || null),
        propertyImages: {
          create: (images || []).map((imgUrl: string) => ({ url: imgUrl })),
        },
        propertyDocuments: {
          create: (documents || []).map((doc: any) => ({
            name: typeof doc === 'string' ? 'Document' : (doc.name || 'Document'),
            url: typeof doc === 'string' ? doc : doc.url,
          })),
        },
      },
    });

    await logStatusChange(property.id, initialStatus, req.user.id, 'Listing created and submitted for approval.');

    return res.status(201).json({
      message: 'Property listing created successfully. Pending approval.',
      property,
    });
  } catch (error) {
    console.error('Create property error:', error);
    return res.status(500).json({ message: 'Internal server error creating property listing' });
  }
};

export const updateProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Authorization check
    const isOwnerOfProperty = property.ownerId === req.user.id;
    const isAgentOfProperty = property.agentId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isOwnerOfProperty && !isAgentOfProperty && !isAdmin) {
      return res.status(403).json({ message: 'You are not authorized to update this listing' });
    }

    const {
      title,
      description,
      price,
      address,
      latitude,
      longitude,
      type,
      purpose,
      category,
      city,
      area,
      bedrooms,
      bathrooms,
      areaSize,
      featured,
      readyForPossession,
      amenities,
      images,
      videos,
      tourUrl,
      documents,
      status,
      agentId,
    } = req.body;

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (address !== undefined) updateData.address = address;
    if (latitude !== undefined) updateData.latitude = parseFloat(latitude);
    if (longitude !== undefined) updateData.longitude = parseFloat(longitude);
    if (type !== undefined) updateData.type = type;
    if (purpose !== undefined) updateData.purpose = purpose as PropertyPurpose;
    if (category !== undefined) updateData.category = category;
    if (city !== undefined) updateData.city = city;
    if (area !== undefined) updateData.area = area;
    if (bedrooms !== undefined) updateData.bedrooms = bedrooms ? parseInt(bedrooms) : null;
    if (bathrooms !== undefined) updateData.bathrooms = bathrooms ? parseInt(bathrooms) : null;
    if (areaSize !== undefined) updateData.areaSize = areaSize ? parseFloat(areaSize) : null;
    if (featured !== undefined) updateData.featured = featured === true || featured === 'true';
    if (readyForPossession !== undefined) updateData.readyForPossession = readyForPossession === true || readyForPossession === 'true';
    if (amenities !== undefined) updateData.amenities = amenities;
    if (videos !== undefined) updateData.videos = videos;
    if (tourUrl !== undefined) updateData.tourUrl = tourUrl || null;

    if (images !== undefined) {
      updateData.images = images;
      updateData.propertyImages = {
        deleteMany: {},
        create: (images || []).map((imgUrl: string) => ({ url: imgUrl })),
      };
    }

    if (documents !== undefined) {
      updateData.propertyDocuments = {
        deleteMany: {},
        create: (documents || []).map((doc: any) => ({
          name: typeof doc === 'string' ? 'Document' : (doc.name || 'Document'),
          url: typeof doc === 'string' ? doc : doc.url,
        })),
      };
    }

    // Agent/Owner can change status to AVAILABLE, SOLD, RENTED, FEATURED
    // Admin can change status to anything (including LIVE, PENDING, REJECTED)
    if (status !== undefined) {
      const isSystemStatus = ([PropertyStatus.LIVE, PropertyStatus.PENDING, PropertyStatus.REJECTED] as PropertyStatus[]).includes(status as PropertyStatus);

      if (isSystemStatus && !isAdmin) {
        return res.status(403).json({ message: 'Only Admins can change workflow approval status' });
      }

      updateData.status = status as PropertyStatus;
    }

    if (agentId !== undefined && (isAdmin || isOwnerOfProperty)) {
      updateData.agentId = agentId || null;
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: updateData,
    });

    if (status !== undefined) {
      await logStatusChange(id, status as PropertyStatus, req.user.id, `Status updated to ${status}`);
    }

    if (price !== undefined && property.price !== updatedProperty.price) {
      await notifyWishlistPriceChange(
        updatedProperty.id,
        updatedProperty.title,
        property.price,
        updatedProperty.price
      );
    }

    return res.json({
      message: 'Property updated successfully',
      property: updatedProperty,
    });
  } catch (error) {
    console.error('Update property error:', error);
    return res.status(500).json({ message: 'Internal server error updating property listing' });
  }
};

export const deleteProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Authorization check
    const isOwnerOfProperty = property.ownerId === req.user.id;
    const isAgentOfProperty = property.agentId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isOwnerOfProperty && !isAgentOfProperty && !isAdmin) {
      return res.status(403).json({ message: 'You are not authorized to delete this listing' });
    }

    await prisma.property.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return res.json({ message: 'Property listing soft-deleted successfully' });
  } catch (error) {
    console.error('Delete property error:', error);
    return res.status(500).json({ message: 'Internal server error deleting property listing' });
  }
};

export const approveProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: { status: PropertyStatus.LIVE },
    });

    await logStatusChange(id, PropertyStatus.LIVE, req.user?.id || 'ADMIN', 'Listing approved by admin.');

    const notifyUserId = property.agentId || property.ownerId;
    if (notifyUserId) {
      await createNotification({
        userId: notifyUserId,
        title: 'Listing Approved',
        message: `Your property listing "${property.title}" has been approved and is now live.`,
        type: NotificationType.LISTING,
        link: `/properties/${property.id}`,
      });
    }

    return res.json({
      message: 'Property listing approved and is now live',
      property: updatedProperty,
    });
  } catch (error) {
    console.error('Approve property error:', error);
    return res.status(500).json({ message: 'Internal server error approving property listing' });
  }
};

export const rejectProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: { status: PropertyStatus.REJECTED },
    });

    await logStatusChange(id, PropertyStatus.REJECTED, req.user?.id || 'ADMIN', 'Listing rejected by admin.');

    const notifyUserId = property.agentId || property.ownerId;
    if (notifyUserId) {
      await createNotification({
        userId: notifyUserId,
        title: 'Listing Rejected',
        message: `Your property listing "${property.title}" was rejected. Please review and resubmit.`,
        type: NotificationType.LISTING,
        link: '/dashboard/agent',
      });
    }

    return res.json({
      message: 'Property listing rejected',
      property: updatedProperty,
    });
  } catch (error) {
    console.error('Reject property error:', error);
    return res.status(500).json({ message: 'Internal server error rejecting property listing' });
  }
};

export const getPropertyStatusLog = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { propertyId } = req.params;

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Non-admins can only view logs for their own properties
    const isAdmin = req.user?.role === UserRole.ADMIN;
    const isOwner = property.ownerId === req.user?.id;
    const isAgent = property.agentId === req.user?.id;

    if (!isAdmin && !isOwner && !isAgent) {
      return res.status(403).json({ message: 'Not authorized to view status history for this listing' });
    }

    const logs = await prisma.propertyStatusLog.findMany({
      where: { propertyId },
      orderBy: { createdAt: 'asc' },
    });

    return res.json(logs);
  } catch (error) {
    console.error('Get property status log error:', error);
    return res.status(500).json({ message: 'Internal server error fetching status log' });
  }
};

export const restoreProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const isOwnerOfProperty = property.ownerId === req.user.id;
    const isAgentOfProperty = property.agentId === req.user.id;
    const isAdmin = req.user.role === UserRole.ADMIN;

    if (!isOwnerOfProperty && !isAgentOfProperty && !isAdmin) {
      return res.status(403).json({ message: 'You are not authorized to restore this listing' });
    }

    const restored = await prisma.property.update({
      where: { id },
      data: { deletedAt: null },
    });

    await logStatusChange(id, property.status, req.user.id, 'Listing restored from soft-delete.');

    return res.json({ message: 'Property listing restored successfully', property: restored });
  } catch (error) {
    console.error('Restore property error:', error);
    return res.status(500).json({ message: 'Internal server error restoring property listing' });
  }
};
