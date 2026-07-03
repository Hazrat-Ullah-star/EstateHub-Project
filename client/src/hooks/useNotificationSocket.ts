import { useEffect } from 'react';
import type { Notification } from '@estatehub/shared';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import socketService from '../services/socket';

export function useNotificationSocket() {
  const { user, isAuthenticated } = useAuthStore();
  const { addNotification, fetchUnreadCount, reset } = useNotificationStore();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      reset();
      return;
    }

    socketService.connect(user.id);
    fetchUnreadCount();

    const handleNotification = (data: Notification) => {
      addNotification(data);
    };

    socketService.onReceiveNotification(handleNotification);

    return () => {
      socketService.off('receive_notification');
    };
  }, [isAuthenticated, user, addNotification, fetchUnreadCount, reset]);
}
