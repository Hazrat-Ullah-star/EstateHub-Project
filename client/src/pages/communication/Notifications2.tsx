import React, { useEffect, useState } from 'react';
import { BellRing, Filter } from 'lucide-react';
import api from '../../services/api/axios';
import { Notification } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const Notifications2: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/notifications');
        setNotifications(res.data);
      } catch (err) {
        console.error('Error loading notifications:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (err) {
      console.error('Error marking read:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BellRing className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Activity Feed</h1>
            <p className="text-slate-500 text-xs mt-0.5">{unreadCount} unread notifications</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant={filter === 'all' ? 'primary' : 'secondary'} onClick={() => setFilter('all')} className="text-xs px-3">
            All
          </Button>
          <Button variant={filter === 'unread' ? 'primary' : 'secondary'} onClick={() => setFilter('unread')} className="text-xs px-3">
            <Filter className="h-3 w-3" /> Unread
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <p className="text-slate-500 text-sm">No notifications to show.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((n) => (
            <Card
              key={n.id}
              className={`glass-card flex items-center justify-between ${!n.read ? 'bg-blue-50/30' : ''}`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm text-slate-900">{n.title}</p>
                  {!n.read && <Badge variant="info">New</Badge>}
                </div>
                <p className="text-xs text-slate-600 mt-1">{n.message}</p>
              </div>
              {!n.read && (
                <Button variant="ghost" onClick={() => handleMarkRead(n.id)} className="text-xs shrink-0">
                  Mark read
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications2;
