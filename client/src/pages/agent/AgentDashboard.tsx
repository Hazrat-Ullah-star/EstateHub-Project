import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Calendar,
  Clock,
  PlusCircle,
  ListChecks,
  Users,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Property, Booking } from '@estatehub/shared';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center py-40 gap-3">
    <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
    <span className="text-sm text-slate-500">Loading agent dashboard...</span>
  </div>
);

export const AgentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [listings, setListings] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const [bookingsRes, ...propertyRes] = await Promise.all([
          api.get('/bookings'),
          api.get('/properties', { params: { status: 'LIVE' } }),
          api.get('/properties', { params: { status: 'PENDING' } }),
          api.get('/properties', { params: { status: 'REJECTED' } }),
        ]);
        const allProperties = propertyRes.flatMap((r) => r.data as Property[]);
        const mine = user.role === 'ADMIN' ? allProperties : allProperties.filter((p) => p.agentId === user.id);
        setListings(mine);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error('Agent dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.id, user?.role]);

  if (loading) return <LoadingSpinner />;

  const liveCount = listings.filter((p) => p.status === 'LIVE').length;
  const pendingCount = listings.filter((p) => p.status === 'PENDING').length;
  const pendingLeads = bookings.filter((b) => b.status === 'PENDING').length;
  const completedDeals = bookings.filter((b) => b.status === 'COMPLETED').length;

  const quickLinks = [
    { label: 'My Listings', desc: 'Manage your property portfolio', to: '/dashboard/agent/listings', icon: Home },
    { label: 'Create Listing', desc: 'Add a new property', to: '/dashboard/agent/create', icon: PlusCircle },
    { label: 'Approval Queue', desc: 'Track pending submissions', to: '/dashboard/agent/approval', icon: ListChecks },
    { label: 'Lead Management', desc: 'View booking inquiries', to: '/dashboard/agent/leads', icon: Users },
    { label: 'Deal History', desc: 'Completed transactions', to: '/dashboard/agent/deals', icon: Briefcase },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Agent Dashboard</h1>
            <p className="text-slate-500 text-xs mt-0.5">Welcome back, {user?.name}</p>
          </div>
        </div>
        <Button onClick={() => navigate('/dashboard/agent/create')}>
          <PlusCircle className="h-4 w-4" /> New Listing
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card flex items-center justify-between p-6">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase">Live Listings</span>
            <h4 className="text-2xl font-black text-slate-900 mt-1">{liveCount}</h4>
          </div>
          <Home className="h-8 w-8 text-emerald-500/30" />
        </Card>
        <Card className="glass-card flex items-center justify-between p-6">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase">Pending Approval</span>
            <h4 className="text-2xl font-black text-slate-900 mt-1">{pendingCount}</h4>
          </div>
          <Clock className="h-8 w-8 text-amber-500/30" />
        </Card>
        <Card className="glass-card flex items-center justify-between p-6">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase">Active Leads</span>
            <h4 className="text-2xl font-black text-slate-900 mt-1">{pendingLeads}</h4>
          </div>
          <Calendar className="h-8 w-8 text-blue-500/30" />
        </Card>
        <Card className="glass-card flex items-center justify-between p-6">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase">Completed Deals</span>
            <h4 className="text-2xl font-black text-slate-900 mt-1">{completedDeals}</h4>
          </div>
          <Briefcase className="h-8 w-8 text-indigo-500/30" />
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickLinks.map(({ label, desc, to, icon: Icon }) => (
          <Card
            key={to}
            hoverable
            className="glass-card cursor-pointer flex flex-col gap-3"
            onClick={() => navigate(to)}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-sm">{label}</h3>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </div>
          </Card>
        ))}
      </div>

      <Card className="glass-card flex flex-col gap-4">
        <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">Recent Leads</h3>
        {bookings.length === 0 ? (
          <p className="text-slate-400 text-xs py-6 text-center">No leads yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.slice(0, 5).map((bk) => (
              <div key={bk.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-xs font-bold text-slate-900">Visit on {bk.date} at {bk.time}</p>
                  <Badge variant={bk.status === 'PENDING' ? 'warning' : bk.status === 'CONFIRMED' ? 'success' : 'neutral'}>
                    {bk.status}
                  </Badge>
                </div>
                <Button variant="ghost" className="text-xs" onClick={() => navigate('/dashboard/agent/leads')}>
                  View
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AgentDashboard;
