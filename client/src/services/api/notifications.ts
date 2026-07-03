import api from './axios';
import { Notification, NotificationPreferences } from '@estatehub/shared';

export async function fetchNotifications(category?: string): Promise<Notification[]> {
  const params: Record<string, string> = {};
  if (category && category !== 'ALL') {
    params.category = category;
  }
  const response = await api.get('/notifications', { params });
  return response.data;
}

export async function fetchUnreadCount(): Promise<number> {
  const response = await api.get('/notifications/unread-count');
  return response.data.count;
}

export async function markNotificationRead(id: string): Promise<Notification> {
  const response = await api.patch(`/notifications/${id}/read`);
  return response.data.notification;
}

export async function markAllNotificationsRead(): Promise<void> {
  await api.patch('/notifications/read-all');
}

export async function fetchNotificationPreferences(): Promise<NotificationPreferences> {
  const response = await api.get('/notifications/preferences');
  return response.data;
}

export async function updateNotificationPreferences(
  prefs: Partial<NotificationPreferences>
): Promise<NotificationPreferences> {
  const response = await api.patch('/notifications/preferences', prefs);
  return response.data.preferences;
}
