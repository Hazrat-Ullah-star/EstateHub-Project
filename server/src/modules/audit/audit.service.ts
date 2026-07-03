import { prisma } from '../../config/db';

export interface CreateAuditLogParams {
  userId?: string;
  action: string;
  details?: string;
  ipAddress?: string;
}

export const createAuditLog = async (params: CreateAuditLogParams) => {
  return prisma.auditLog.create({
    data: {
      userId: params.userId,
      action: params.action,
      details: params.details,
      ipAddress: params.ipAddress,
    },
  });
};

export const getClientIp = (req: { ip?: string; headers?: Record<string, unknown> }) => {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.ip;
};
