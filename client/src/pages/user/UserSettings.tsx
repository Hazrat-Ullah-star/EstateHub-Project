import React, { useEffect, useState } from 'react';
import { Settings, Bell, Lock } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const PREFS_KEY = 'estatehub_notification_prefs';

interface NotificationPrefs {
  emailBookings: boolean;
  emailMessages: boolean;
  emailMarketing: boolean;
  pushBookings: boolean;
  pushMessages: boolean;
}

const defaultPrefs: NotificationPrefs = {
  emailBookings: true,
  emailMessages: true,
  emailMarketing: false,
  pushBookings: true,
  pushMessages: true,
};

export const UserSettings: React.FC = () => {
  const [prefs, setPrefs] = useState<NotificationPrefs>(defaultPrefs);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PREFS_KEY);
    if (stored) {
      try {
        setPrefs({ ...defaultPrefs, ...JSON.parse(stored) });
      } catch {
        // ignore invalid JSON
      }
    }
  }, []);

  const handleToggle = (key: keyof NotificationPrefs) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSavePrefs = () => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    setSaved(true);
  };

  const prefItems: { key: keyof NotificationPrefs; label: string; desc: string }[] = [
    { key: 'emailBookings', label: 'Booking updates via email', desc: 'Confirmations, cancellations, and reminders.' },
    { key: 'emailMessages', label: 'New messages via email', desc: 'Get notified when agents reply to you.' },
    { key: 'emailMarketing', label: 'Market insights & promotions', desc: 'Weekly trends and featured listings.' },
    { key: 'pushBookings', label: 'Booking push notifications', desc: 'Real-time visit status on your device.' },
    { key: 'pushMessages', label: 'Message push notifications', desc: 'Instant alerts for new chat messages.' },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Settings className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Manage notifications and account security.
          </p>
        </div>
      </div>

      <Card className="glass-card">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
          <Bell className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-sm">
            Notification Preferences
          </h3>
        </div>

        <div className="flex flex-col gap-4">
          {prefItems.map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between p-4 bg-slate-50/80 border border-slate-200/50 rounded-lg cursor-pointer hover:bg-white/80 transition"
            >
              <div>
                <span className="font-semibold text-sm text-slate-900">
                  {item.label}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              </div>

              <input
                type="checkbox"
                checked={prefs[item.key]}
                onChange={() => handleToggle(item.key)}
                className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>
          ))}
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
          {saved ? (
            <span className="text-sm text-emerald-600 font-medium">
              Preferences saved locally.
            </span>
          ) : (
            <span className="text-xs text-slate-400">
              Stored in your browser (localStorage).
            </span>
          )}

          <Button onClick={handleSavePrefs}>
            Save Preferences
          </Button>
        </div>
      </Card>

      <Card className="glass-card opacity-75">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
          <Lock className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-sm">
            Change Password
          </h3>
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input id="currentPassword" label="Current Password" type="password" disabled />
          <Input id="newPassword" label="New Password" type="password" disabled />
          <Input id="confirmPassword" label="Confirm New Password" type="password" disabled />

          <p className="text-xs text-slate-500">
            Password change will be available in a future release.
          </p>

          <Button disabled variant="secondary">
            Update Password (Coming Soon)
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default UserSettings;