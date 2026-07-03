import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { TicketStatus } from '@prisma/client';

export const createTicket = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { subject, description } = req.body;
    if (!subject || !description) {
      return res.status(400).json({ message: 'subject and description are required' });
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: req.user.id,
        subject,
        description,
        status: TicketStatus.OPEN,
      },
    });

    return res.status(201).json({
      message: 'Support ticket created successfully',
      ticket,
    });
  } catch (error) {
    console.error('Create support ticket error:', error);
    return res.status(500).json({ message: 'Internal server error creating support ticket' });
  }
};

export const listMyTickets = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const tickets = await prisma.supportTicket.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(tickets);
  } catch (error) {
    console.error('List support tickets error:', error);
    return res.status(500).json({ message: 'Internal server error fetching support tickets' });
  }
};

export const listAllTickets = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const tickets = await prisma.supportTicket.findMany({
      include: {
        user: { select: { id: true, name: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(tickets);
  } catch (error) {
    console.error('List all support tickets error:', error);
    return res.status(500).json({ message: 'Internal server error fetching all support tickets' });
  }
};

export const updateTicketStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !Object.values(TicketStatus).includes(status)) {
      return res.status(400).json({ message: 'Valid status is required' });
    }

    const existing = await prisma.supportTicket.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Support ticket not found' });
    }

    const ticket = await prisma.supportTicket.update({
      where: { id },
      data: { status: status as TicketStatus },
    });

    return res.json({
      message: 'Ticket status updated successfully',
      ticket,
    });
  } catch (error) {
    console.error('Update ticket status error:', error);
    return res.status(500).json({ message: 'Internal server error updating ticket status' });
  }
};
