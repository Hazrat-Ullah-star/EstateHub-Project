import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutGrid, Calendar, Heart } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const HomeDashboard1: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [stats, setStats] = useState({ bookings: 0, wishlist: 0, properties: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [bookingsRes, propsRes] = await Promise.all([
          isAuthenticated ? api.get('/bookings').catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
          api.get('/properties', { params: { status: 'LIVE' } }),
        ]);
        let wishlistCount = 0;
        if (isAuthenticated) {
          try {
            const wl = await api.get('/wishlist');
            wishlistCount = wl.data.length;
          } catch { /* ignore */ }
        }
        setStats({
          bookings: bookingsRes.data.length,
          wishlist: wishlistCount,
          properties: propsRes.data.length,
        });
      } catch { /* ignore */ }
    };
    load();
  }, [isAuthenticated]);

  const tiles = [
    { label: 'Live Listings', value: stats.properties, icon: LayoutGrid, action: () => navigate('/search') },
    { label: 'My Bookings', value: stats.bookings, icon: Calendar, action: () => navigate(isAuthenticated ? '/dashboard' : '/login') },
    { label: 'Saved', value: stats.wishlist, icon: Heart, action: () => navigate(isAuthenticated ? '/dashboard' : '/login') },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          {isAuthenticated ? `Hello, ${user?.name?.split(' ')[0] || 'there'}` : 'Welcome to EstateHub'}
        </h1>
        <p className="text-slate-500 text-sm mt-1">Your personal property dashboard.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {tiles.map(({ label, value, icon: Icon, action }) => (
          <Card key={label} hoverable className="glass-card cursor-pointer" onClick={action}>
            <Icon className="h-6 w-6 text-blue-600 mb-3" />
            <p className="text-2xl font-black text-slate-900">{value}</p>
            <p className="text-xs text-slate-500 font-semibold uppercase mt-1">{label}</p>
          </Card>
        ))}
      </div>

      <Button onClick={() => navigate('/search')} className="w-full sm:w-auto">Browse Properties</Button>
    </div>
  );
};

export default HomeDashboard1;
