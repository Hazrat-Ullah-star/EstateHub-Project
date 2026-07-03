import React, { useEffect, useState } from 'react';
import { Bell, Save } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';

interface NotificationPrefs {
  pushEnabled: boolean;
  emailBooking: boolean;
  emailChat: boolean;
  emailListing: boolean;
  emailPrice: boolean;
  emailOffer: boolean;
  emailNews: boolean;
}

const defaultPrefs: NotificationPrefs = {
  pushEnabled: false,
  emailBooking: true,
  emailChat: true,
  emailListing: true,
  emailPrice: true,
  emailOffer: true,
  emailNews: true,
};

export const PreferencesNotifications: React.FC = () => {
  const { user, checkAuth } = useAuthStore();
  const [prefs, setPrefs] = useState<NotificationPrefs>(defaultPrefs);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPrefs = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/auth/me');
        const p = res.data;
        setPrefs({
          pushEnabled: p.pushEnabled ?? defaultPrefs.pushEnabled,
          emailBooking: p.emailBooking ?? defaultPrefs.emailBooking,
          emailChat: p.emailChat ?? defaultPrefs.emailChat,
          emailListing: p.emailListing ?? defaultPrefs.emailListing,
          emailPrice: p.emailPrice ?? defaultPrefs.emailPrice,
          emailOffer: p.emailOffer ?? defaultPrefs.emailOffer,
          emailNews: p.emailNews ?? defaultPrefs.emailNews,
        });
      } catch {
        if (user) {
          setPrefs({
            pushEnabled: (user as any).pushEnabled ?? defaultPrefs.pushEnabled,
            emailBooking: (user as any).emailBooking ?? defaultPrefs.emailBooking,
            emailChat: (user as any).emailChat ?? defaultPrefs.emailChat,
            emailListing: (user as any).emailListing ?? defaultPrefs.emailListing,
            emailPrice: (user as any).emailPrice ?? defaultPrefs.emailPrice,
            emailOffer: (user as any).emailOffer ?? defaultPrefs.emailOffer,
            emailNews: (user as any).emailNews ?? defaultPrefs.emailNews,
          });
        }
      } finally {
        setLoading(false);
      }
    };
    loadPrefs();
  }, [user]);

  const handleToggle = (key: keyof NotificationPrefs) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSave = async () => {
    if (!user?.id) return;
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      await api.patch(`/users/${user.id}`, prefs);
      await checkAuth();
      setSaved(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save notification preferences.');
    } finally {
      setSaving(false);
    }
  };

  const items: { key: keyof NotificationPrefs; label: string; desc: string }[] = [
    { key: 'pushEnabled', label: 'Browser Push Notifications', desc: 'Enable or disable real-time push alerts in the browser.' },
    { key: 'emailBooking', label: 'Booking emails', desc: 'Visit confirmations and appointment reminders.' },
    { key: 'emailChat', label: 'Message emails', desc: 'Agent replies, buyer inquiries and chat alerts.' },
    { key: 'emailListing', label: 'Listing approvals', desc: 'Notifications about listing statuses (Draft, Live, Rejected).' },
    { key: 'emailPrice', label: 'Price changes', desc: 'Alerts when saved property prices change.' },
    { key: 'emailOffer', label: 'Offer alerts', desc: 'Alerts when offers/leads are received.' },
    { key: 'emailNews', label: 'Market insights', desc: 'Local trends and platform news updates.' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading preferences...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl">
      <div className="flex items-center gap-3">
        <Bell className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Notification Preferences
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Choose how and when you want to be notified by EstateHub.
          </p>
        </div>
      </div>

      <Card className="glass-card">
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between p-4 bg-slate-50/80 border border-slate-200/50 rounded-lg cursor-pointer"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>

              <input
                type="checkbox"
                checked={prefs[item.key]}
                onChange={() => handleToggle(item.key)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>
          ))}
        </div>

        {error && (
          <p className="text-sm text-red-500 font-semibold mt-4">{error}</p>
        )}

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100">
          <Button onClick={handleSave} isLoading={saving}>
            <Save className="h-4 w-4" />
            Save Preferences
          </Button>

          {saved && (
            <span className="text-sm text-emerald-600">
              Preferences saved successfully.
            </span>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PreferencesNotifications;