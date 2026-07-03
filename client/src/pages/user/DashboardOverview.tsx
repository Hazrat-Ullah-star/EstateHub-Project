import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Home, Heart, ArrowRight } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const DashboardOverview: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const load = async () => {
      setLoading(true);
      try {
        const [bookingsRes, propertiesRes] = await Promise.all([
          api.get('/bookings'),
          api.get('/properties', { params: { status: 'LIVE' } }),
        ]);
        setBookings(bookingsRes.data);
        setProperties(propertiesRes.data.slice(0, 4));
      } catch (err) {
        console.error('Error loading dashboard overview:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAuthenticated, navigate]);

  const pendingBookings = bookings.filter((b) => b.status === 'PENDING').length;
  const confirmedBookings = bookings.filter((b) => b.status === 'CONFIRMED').length;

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

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: Calendar, color: 'text-blue-600' },
    { label: 'Pending Visits', value: pendingBookings, icon: LayoutDashboard, color: 'text-amber-600' },
    { label: 'Confirmed', value: confirmedBookings, icon: Heart, color: 'text-emerald-600' },
    { label: 'Live Listings', value: properties.length, icon: Home, color: 'text-indigo-600' },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 text-xs mt-0.5">Welcome back, {user?.name || 'User'}.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="glass-card flex flex-col gap-2 p-6">
            <Icon className={`h-5 w-5 ${color}`} />
            <span className="text-xs text-slate-400 font-semibold uppercase">{label}</span>
            <h4 className="text-2xl font-black text-slate-900">{value}</h4>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900 text-sm">Featured Listings</h3>
          <Button variant="secondary" onClick={() => navigate('/search')} className="text-xs">
            Browse All
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {properties.map((p) => (
            <div
              key={p.id}
              className="flex gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer transition"
              onClick={() => navigate(`/properties/${p.id}`)}
            >
              <img
                src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=120'}
                alt={p.title}
                className="w-20 h-20 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-slate-900 truncate">{p.title}</p>
                <div className="mt-1"><Badge variant="info">{p.purpose}</Badge></div>
                <p className="text-sm font-black text-blue-600 mt-1">${p.price?.toLocaleString()}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 self-center" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default DashboardOverview;
