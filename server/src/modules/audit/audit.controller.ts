import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';

export const listAuditLogs = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { action, userId, limit = '50', offset = '0' } = req.query;

    const where: { action?: string; userId?: string } = {};
    if (typeof action === 'string') where.action = action;
    if (typeof userId === 'string') where.userId = userId;

    const take = Math.min(parseInt(limit as string, 10) || 50, 200);
    const skip = parseInt(offset as string, 10) || 0;

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        include: {
          user: { select: { id: true, name: true, email: true, role: true } },
        },
        orderBy: { createdAt: 'desc' },
        take,
        skip,
      }),
      prisma.auditLog.count({ where }),
    ]);

    return res.json({ logs, total, limit: take, offset: skip });
  } catch (error) {
    console.error('List audit logs error:', error);
    return res.status(500).json({ message: 'Internal server error fetching audit logs' });
  }
};
