import { Server } from 'socket.io';
import type { Server as HttpServer } from 'http';
import { isAllowedClientOrigin } from './config/cors';

const activeUsers = new Map<string, string>();
let ioInstance: Server | null = null;

export function getIO(): Server {
  if (!ioInstance) {
    throw new Error('Socket.io has not been initialized');
  }
  return ioInstance;
}

export function emitToUser(userId: string, event: string, data: unknown) {
  if (!ioInstance) return;
  const socketId = activeUsers.get(userId);
  if (socketId) {
    ioInstance.to(socketId).emit(event, data);
  }
}

export function initSocket(server: HttpServer): Server {
  const io = new Server(server, {
    cors: {
      origin: (origin, callback) => {
        if (isAllowedClientOrigin(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error(`Origin ${origin} not allowed by Socket.io CORS`));
      },
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`Socket client connected: ${socket.id}`);

    socket.on('user_online', (userId: string) => {
      if (userId) {
        activeUsers.set(userId, socket.id);
        console.log(`User online: ${userId} (Socket: ${socket.id})`);
        io.emit('user_online_status', { userId, status: 'online' });
      }
    });

    socket.on('join_conversation', (conversationId: string) => {
      socket.join(conversationId);
      console.log(`Socket ${socket.id} joined conversation room: ${conversationId}`);
    });

    socket.on('send_message', (data: {
      id: string;
      conversationId: string;
      senderId: string;
      message: string;
      type: string;
      createdAt: string;
      recipientId: string;
    }) => {
      console.log(`Message received on socket from ${data.senderId}:`, data.message);

      io.to(data.conversationId).emit('receive_message', data);

      const recipientSocketId = activeUsers.get(data.recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('new_chat_notification', {
          senderId: data.senderId,
          message: data.message,
        });
      }
    });

    socket.on('typing', (data: { conversationId: string; userId: string; isTyping: boolean }) => {
      socket.to(data.conversationId).emit('typing', data);
    });

    socket.on('send_notification', (data: { userId: string; title: string; message: string }) => {
      const recipientSocketId = activeUsers.get(data.userId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('receive_notification', data);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket client disconnected: ${socket.id}`);

      let offlineUserId: string | null = null;
      for (const [userId, socketId] of activeUsers.entries()) {
        if (socketId === socket.id) {
          offlineUserId = userId;
          activeUsers.delete(userId);
          break;
        }
      }

      if (offlineUserId) {
        console.log(`User offline: ${offlineUserId}`);
        io.emit('user_online_status', { userId: offlineUserId, status: 'offline' });
      }
    });
  });

  ioInstance = io;
  return io;
}
