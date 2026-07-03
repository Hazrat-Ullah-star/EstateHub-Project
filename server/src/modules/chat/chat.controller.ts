import { Response } from 'express';
import { prisma } from '../../config/db';
import { AuthenticatedRequest } from '../../middleware/auth';
import { ChatMessageType, NotificationType } from '@prisma/client';
import { createNotification } from '../notifications/notification.service';

export const sendMessage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const { recipientId, message, type } = req.body;
    if (!recipientId || !message) {
      return res.status(400).json({ message: 'Recipient ID and message content are required' });
    }

    // Standardized conversation ID sorting participant IDs alphabetically
    const conversationId = [req.user.id, recipientId].sort().join('-');

    const chatMessage = await prisma.chatMessage.create({
      data: {
        conversationId,
        senderId: req.user.id,
        message,
        type: (type as ChatMessageType) || ChatMessageType.TEXT,
      },
      include: {
        sender: { select: { id: true, name: true, profileImage: true } },
      },
    });

    const senderName = chatMessage.sender.name;
    await createNotification({
      userId: recipientId,
      title: 'New Message',
      message: `${senderName}: ${message.length > 80 ? `${message.slice(0, 80)}...` : message}`,
      type: NotificationType.CHAT,
      link: '/chat',
    });

    return res.status(201).json(chatMessage);
  } catch (error) {
    console.error('Send message error:', error);
    return res.status(500).json({ message: 'Internal server error sending message' });
  }
};

export const getConversations = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Query messages where user is sender or conversation contains user ID
    const messages = await prisma.chatMessage.findMany({
      where: {
        conversationId: {
          contains: req.user.id,
        },
      },
      include: {
        sender: { select: { id: true, name: true, profileImage: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Group by conversation ID
    const conversationsMap = new Map();
    for (const msg of messages) {
      if (!conversationsMap.has(msg.conversationId)) {
        // Find other participant ID from conversationId
        const parts = msg.conversationId.split('-');
        const otherId = parts.find((p) => p !== req.user?.id);
        
        conversationsMap.set(msg.conversationId, {
          id: msg.conversationId,
          lastMessage: {
            id: msg.id,
            message: msg.message,
            type: msg.type,
            createdAt: msg.createdAt,
            senderId: msg.senderId,
          },
          otherParticipantId: otherId,
        });
      }
    }

    // Resolve user details of the other participants
    const conversations = Array.from(conversationsMap.values());
    const resolvedConversations = await Promise.all(
      conversations.map(async (c) => {
        let otherUser = null;
        if (c.otherParticipantId) {
          otherUser = await prisma.user.findUnique({
            where: { id: c.otherParticipantId },
            select: { id: true, name: true, email: true, role: true, profileImage: true },
          });
        }
        return {
          id: c.id,
          lastMessage: c.lastMessage,
          otherParticipant: otherUser,
        };
      })
    );

    return res.json(resolvedConversations);
  } catch (error) {
    console.error('Get conversations error:', error);
    return res.status(500).json({ message: 'Internal server error fetching conversations' });
  }
};

export const getMessagesByConversationId = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { conversationId } = req.params;
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Verify user is part of the conversation
    if (!conversationId.includes(req.user.id)) {
      return res.status(403).json({ message: 'You are not authorized to view this chat history' });
    }

    const messages = await prisma.chatMessage.findMany({
      where: { conversationId },
      include: {
        sender: { select: { id: true, name: true, profileImage: true } },
      },
      orderBy: { createdAt: 'asc' },
    });

    return res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    return res.status(500).json({ message: 'Internal server error fetching chat history' });
  }
};
