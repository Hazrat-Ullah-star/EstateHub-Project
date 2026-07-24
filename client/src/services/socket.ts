import { io, Socket } from 'socket.io-client';

function getSocketUrl(): string | undefined {
  if (import.meta.env.DEV) return undefined;
  const raw = (import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000').trim().replace(/\/+$/, '');
  return raw.endsWith('/api') ? raw.slice(0, -4) : raw;
}

const SOCKET_URL = getSocketUrl();

class SocketService {
  public socket: Socket | null = null;

  public connect(userId: string) {
    if (this.socket) return;

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      withCredentials: true,
    });

    this.socket.on('connect', () => {
      console.log('Connected to realtime socket server:', this.socket?.id);
      this.socket?.emit('user_online', userId);
    });

    this.socket.on('disconnect', () => {
      console.log('Realtime socket server disconnected');
    });
  }

  public disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  public joinConversation(conversationId: string) {
    this.socket?.emit('join_conversation', conversationId);
  }

  public sendMessage(messageData: {
    id: string;
    conversationId: string;
    senderId: string;
    message: string;
    type: string;
    createdAt: string;
    recipientId: string;
  }) {
    this.socket?.emit('send_message', messageData);
  }

  public sendTyping(conversationId: string, userId: string, isTyping: boolean) {
    this.socket?.emit('typing', { conversationId, userId, isTyping });
  }

  public onMessageReceived(callback: (data: any) => void) {
    this.socket?.on('receive_message', callback);
  }

  public onTypingReceived(callback: (data: any) => void) {
    this.socket?.on('typing', callback);
  }

  public onOnlineStatusReceived(callback: (data: { userId: string; status: 'online' | 'offline' }) => void) {
    this.socket?.on('user_online_status', callback);
  }

  public onNewNotification(callback: (data: any) => void) {
    this.socket?.on('new_chat_notification', callback);
  }

  public onReceiveNotification(callback: (data: any) => void) {
    this.socket?.on('receive_notification', callback);
  }

  public off(event: string) {
    this.socket?.off(event);
  }
}

export const socketService = new SocketService();
export default socketService;
