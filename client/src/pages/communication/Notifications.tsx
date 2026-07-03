import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, CheckCheck, Filter } from 'lucide-react';
import { Notification, NotificationType } from '@estatehub/shared';
import { useNotificationStore } from '../../store/notificationStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const CATEGORIES: { value: string; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: NotificationType.BOOKING, label: 'Bookings' },
  { value: NotificationType.CHAT, label: 'Messages' },
  { value: NotificationType.LISTING, label: 'Listings' },
  { value: NotificationType.PRICE, label: 'Price Alerts' },
  { value: NotificationType.OFFER, label: 'Offers' },
  { value: NotificationType.NEWS, label: 'News' },
  { value: NotificationType.SYSTEM, label: 'System' },
];

const typeEmoji: Record<NotificationType, string> = {
  [NotificationType.BOOKING]: '📅',
  [NotificationType.CHAT]: '💬',
  [NotificationType.LISTING]: '🏠',
  [NotificationType.PRICE]: '💰',
  [NotificationType.OFFER]: '🤝',
  [NotificationType.NEWS]: '📰',
  [NotificationType.SYSTEM]: '🔔',
};

function formatRelativeTime(dateStr: string | Date): string {
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minutes ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hours ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}

export const NotificationsPage: React.FC = () => {
  const [category, setCategory] = useState('ALL');
  const { notifications, isLoading, fetchNotifications, markAsRead, markAllAsRead, unreadCount } =
    useNotificationStore();

  useEffect(() => {
    fetchNotifications(category);
  }, [category, fetchNotifications]);

  const handleMarkRead = async (notification: Notification) => {
    if (!notification.read) {
      await markAsRead(notification.id);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-blue-600 font-semibold">Notifications</p>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">Your Activity</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-slate-500 mt-1">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" onClick={() => markAllAsRead()} className="flex items-center gap-2">
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-slate-400" />
          <span className="text-sm font-semibold text-slate-600">Filter by category</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                category === cat.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </Card>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      ) : notifications.length === 0 ? (
        <Card className="p-12 text-center">
          <Bell className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700">No notifications</h3>
          <p className="text-sm text-slate-500 mt-2">
            {category === 'ALL'
              ? "You're all caught up! New activity will appear here."
              : 'No notifications in this category.'}
          </p>
          <Link to="/search" className="text-sm font-semibold text-blue-600 hover:text-blue-700 mt-4 inline-block">
            Browse properties →
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <article
              key={notification.id}
              className={`rounded-2xl border p-5 transition ${
                notification.read
                  ? 'border-slate-200 bg-white'
                  : 'border-blue-200 bg-blue-50/60'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">{typeEmoji[notification.type] || '🔔'}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={`font-semibold ${notification.read ? 'text-slate-900' : 'text-blue-900'}`}>
                      {notification.title}
                    </h3>
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(notification)}
                        className="shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Mark read
                      </button>
                    )}
                  </div>
                  <p className={`mt-1 text-sm ${notification.read ? 'text-slate-600' : 'text-blue-800'}`}>
                    {notification.message}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <p className="text-xs text-slate-500">{formatRelativeTime(notification.createdAt)}</p>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {notification.type.toLowerCase()}
                    </span>
                    {notification.link && (
                      <Link
                        to={notification.link}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                      >
                        View details →
                      </Link>
                    )}
                  </div>
                </div>
                {!notification.read && <div className="h-3 w-3 rounded-full bg-blue-600 mt-2 shrink-0" />}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
