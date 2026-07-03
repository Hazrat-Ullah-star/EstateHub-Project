import React, { useEffect, useState } from 'react';
import { User, Mail, Camera, Save } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Badge } from '../../components/Badge';

export const UserProfile: React.FC = () => {
  const { user, checkAuth } = useAuthStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      try {
        const res = await api.get('/auth/me');
        setName(res.data.name || '');
        setPhone(res.data.phone || '');
        setProfileImage(res.data.profileImage || '');
      } catch {
        if (user) {
          setName(user.name || '');
          setPhone(user.phone || '');
          setProfileImage(user.profileImage || '');
        }
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    setSaving(true);
    setMessage('');
    setError('');
    try {
      await api.patch(`/users/${user.id}`, { name, phone, profileImage });
      await checkAuth();
      setMessage('Profile updated successfully.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading profile...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <User className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Profile</h1>
          <p className="text-slate-500 text-xs mt-0.5">View and edit your account information.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="glass-card flex flex-col items-center text-center gap-4">
          <div className="relative">
            <img
              src={profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'}
              alt={name}
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <span className="absolute bottom-1 right-1 bg-blue-600 text-white p-1.5 rounded-full">
              <Camera className="h-3.5 w-3.5" />
            </span>
          </div>
          <div>
            <h2 className="font-bold text-slate-900">{name || 'User'}</h2>
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-1">
              <Mail className="h-3 w-3" /> {user?.email}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant="info">{user?.role}</Badge>
            {user?.isVerified ? (
              <Badge variant="success">Verified</Badge>
            ) : (
              <Badge variant="warning">Unverified</Badge>
            )}
          </div>
        </Card>

        <Card className="glass-card lg:col-span-2">
          <form onSubmit={handleSave} className="flex flex-col gap-5">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
              Edit Profile
            </h3>

            <Input
              id="name"
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              id="phone"
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
            />

            <Input
              id="profileImage"
              label="Profile Image URL"
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
              placeholder="https://example.com/photo.jpg"
            />

            {message ? (
              <p className="text-sm text-emerald-600 font-medium">{message}</p>
            ) : null}
            {error ? (
              <p className="text-sm text-red-500 font-medium">{error}</p>
            ) : null}

            <div className="flex justify-end pt-2">
              <Button type="submit" isLoading={saving}>
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default UserProfile;
