import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { PaymentStatus, PaymentType, NotificationType } from '@prisma/client';
import { createNotification } from '../notifications/notification.service';

export const simulatePayment = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { amount, type } = req.body;
    if (!amount || !type) {
      return res.status(400).json({ message: 'Amount and type are required' });
    }

    // Determine a random simulated status (90% success rate)
    const status = Math.random() > 0.1 ? PaymentStatus.COMPLETED : PaymentStatus.FAILED;

    const payment = await prisma.payment.create({
      data: {
        userId: req.user.id,
        amount: parseFloat(amount),
        type: type as PaymentType,
        status,
      },
    });

    if (status === PaymentStatus.COMPLETED) {
      await createNotification({
        userId: req.user.id,
        title: 'Payment Successful',
        message: `Your payment of $${amount} for ${type.toLowerCase()} was processed successfully.`,
        type: type === PaymentType.DEPOSIT ? NotificationType.OFFER : NotificationType.SYSTEM,
        link: '/dashboard',
      });

      return res.status(201).json({
        message: 'Simulated payment completed successfully',
        payment,
      });
    } else {
      await createNotification({
        userId: req.user.id,
        title: 'Payment Failed',
        message: `Your payment of $${amount} for ${type.toLowerCase()} failed to process.`,
        type: NotificationType.SYSTEM,
        link: '/dashboard',
      });

      return res.status(400).json({
        message: 'Simulated payment processing failed',
        payment,
      });
    }
  } catch (error) {
    console.error('Simulate payment error:', error);
    return res.status(500).json({ message: 'Internal server error simulating transaction' });
  }
};

export const getPaymentsHistory = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const payments = await prisma.payment.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(payments);
  } catch (error) {
    console.error('Get payments history error:', error);
    return res.status(500).json({ message: 'Internal server error fetching payment history' });
  }
};
