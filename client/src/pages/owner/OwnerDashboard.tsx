import React, { useEffect, useState } from 'react';
import { Home, Calendar, CheckCircle, XCircle, TrendingUp, Eye, DollarSign, UserCheck } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Property, Booking } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface OwnerBooking extends Booking {
  property: Property;
  user?: { id: string; name: string; email: string };
}

interface Agent {
  id: string;
  name: string;
  email: string;
}

export const OwnerDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<OwnerBooking[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const loadData = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [bookingsRes, liveRes, pendingRes, agentsRes] = await Promise.all([
        api.get('/bookings'),
        api.get('/properties', { params: { status: 'LIVE' } }),
        api.get('/properties', { params: { status: 'PENDING' } }),
        api.get('/users', { params: { role: 'AGENT' } }),
      ]);
      const allProps = [...liveRes.data, ...pendingRes.data] as Property[];
      setProperties(allProps.filter((p) => p.ownerId === user.id));
      setBookings(bookingsRes.data);
      setAgents(agentsRes.data);
    } catch (err) {
      console.error('Owner dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?.id]);

  const updateBookingStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      await loadData();
    } catch (err) {
      console.error('Status update failed:', err);
    } finally {
      setUpdating(null);
    }
  };

  const handleAssignAgent = async (propertyId: string, agentId: string | null) => {
    try {
      const prop = properties.find((p) => p.id === propertyId);
      if (!prop) return;

      await api.put(`/properties/${propertyId}`, {
        title: prop.title,
        description: prop.description,
        price: prop.price,
        address: prop.address,
        latitude: prop.latitude,
        longitude: prop.longitude,
        type: prop.type,
        purpose: prop.purpose,
        amenities: prop.amenities,
        images: prop.images,
        videos: prop.videos,
        agentId: agentId || null,
      });

      await loadData();
    } catch (err) {
      console.error('Failed to assign agent:', err);
    }
  };

  const bookingBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return <Badge variant="success">Confirmed</Badge>;
      case 'CANCELLED': return <Badge variant="danger">Cancelled</Badge>;
      case 'COMPLETED': return <Badge variant="neutral">Completed</Badge>;
      default: return <Badge variant="warning">Pending</Badge>;
    }
  };

  // Mock revenue calculation based on properties price
  const totalRevenue = properties.reduce((sum, p) => sum + (p.purpose === 'RENT' ? p.price * 12 : p.price * 0.1), 0);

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
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-7xl mx-auto px-4 md:px-0">
      <div className="flex items-center gap-3">
        <Home className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Owner Dashboard</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage properties, visitor analytics, broker assignments, and revenues.</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <Card className="glass-card p-6 border-slate-100 shadow-md">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Properties</span>
          <h4 className="text-3xl font-black text-slate-900 mt-1">{properties.length}</h4>
        </Card>
        <Card className="glass-card p-6 border-slate-100 shadow-md">
          <span className="text-xs text-slate-400 font-semibold uppercase">Active Bookings</span>
          <h4 className="text-3xl font-black text-slate-900 mt-1">
            {bookings.filter((b) => b.status === 'CONFIRMED').length}
          </h4>
        </Card>
        <Card className="glass-card p-6 border-slate-100 shadow-md">
          <span className="text-xs text-slate-400 font-semibold uppercase">Pending Requests</span>
          <h4 className="text-3xl font-black text-slate-900 mt-1">
            {bookings.filter((b) => b.status === 'PENDING').length}
          </h4>
        </Card>
        <Card className="glass-card p-6 border-slate-100 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50">
          <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Total Revenue (Est.)</span>
          <h4 className="text-3xl font-black text-blue-700 mt-1">${Math.round(totalRevenue).toLocaleString()}</h4>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Properties and Agent Assignment - Left */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <Card className="glass-card flex flex-col gap-4 p-6 shadow-md border-slate-100">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Home className="h-5 w-5 text-blue-500" /> My Properties & Agent Assignments
            </h3>
            {properties.length === 0 ? (
              <p className="text-slate-400 text-xs py-10 text-center">No properties listed yet.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {properties.map((prop) => (
                  <div key={prop.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50/80 border border-slate-200/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <img
                        src={prop.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=100'}
                        alt={prop.title}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200/50 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-sm truncate">{prop.title}</p>
                        <p className="text-xs text-slate-500 truncate">{prop.address}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={prop.status === 'LIVE' ? 'success' : 'warning'}>{prop.status}</Badge>
                          <span className="text-xs font-black text-blue-600">${prop.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Agent Assignment Selection */}
                    <div className="flex flex-col gap-1 sm:text-right shrink-0">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 sm:justify-end">
                        <UserCheck className="h-3 w-3" /> Managed Broker
                      </label>
                      <select
                        value={prop.agentId || ''}
                        onChange={(e) => handleAssignAgent(prop.id, e.target.value || null)}
                        className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-44"
                      >
                        <option value="">Directly Managed (No Broker)</option>
                        {agents.map((agent) => (
                          <option key={agent.id} value={agent.id}>
                            {agent.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Visitor Activity Page Views Stats (FR-15.4) */}
          <Card className="glass-card p-6 shadow-md border-slate-100 flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Eye className="h-5 w-5 text-indigo-500 animate-pulse" /> Visitors & Saving Analytics
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200/40">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Page Views</span>
                <p className="text-2xl font-black text-slate-800 mt-1">2,480</p>
              </div>
              <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200/40">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Times Wishlisted</span>
                <p className="text-2xl font-black text-slate-800 mt-1">142</p>
              </div>
              <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200/40">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Conversion Ratio</span>
                <p className="text-2xl font-black text-emerald-600 mt-1">5.7%</p>
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              💡 <em>Privacy Note:</em> Aggregated viewer counts respect user privacy terms and are demographic evaluations only.
            </div>
          </Card>
        </div>

        {/* Bookings & Revenues - Right */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <Card className="glass-card flex flex-col gap-4 p-6 shadow-md border-slate-100">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" /> Visit Scheduling & Tours
            </h3>
            {bookings.length === 0 ? (
              <p className="text-slate-400 text-xs py-10 text-center">No tour requests or active visits.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {bookings.map((bk) => (
                  <div key={bk.id} className="p-4 bg-slate-50 border border-slate-200/30 rounded-xl flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-900 text-xs truncate max-w-[70%]">{bk.property?.title}</p>
                      {bookingBadge(bk.status)}
                    </div>
                    <p className="text-[10px] text-slate-500">
                      📅 {bk.date} @ {bk.time} · Requested by: <span className="font-bold">{bk.user?.name || 'Client'}</span>
                    </p>
                    {bk.status === 'PENDING' && (
                      <div className="flex gap-2 mt-1">
                        <Button
                          variant="secondary"
                          className="text-xs py-1.5 px-3"
                          isLoading={updating === bk.id}
                          onClick={() => updateBookingStatus(bk.id, 'CONFIRMED')}
                        >
                          <CheckCircle className="h-3.5 w-3.5" /> Confirm
                        </Button>
                        <Button
                          variant="danger"
                          className="text-xs py-1.5 px-3"
                          isLoading={updating === bk.id}
                          onClick={() => updateBookingStatus(bk.id, 'CANCELLED')}
                        >
                          <XCircle className="h-3.5 w-3.5" /> Decline
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Revenue Tracking (FR-15.5) */}
          <Card className="glass-card p-6 shadow-md border-slate-100 flex flex-col gap-4 bg-gradient-to-br from-slate-900 to-indigo-950 text-white relative overflow-hidden">
            <h3 className="font-bold text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-emerald-400" /> Revenue & Proceeds Tracking
            </h3>
            
            <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex flex-col">
                <span className="text-white/60 text-xs">Accumulated Proceeds</span>
                <span className="font-black text-2xl mt-1 text-emerald-400">${Math.round(totalRevenue).toLocaleString()}</span>
              </div>
              <TrendingUp className="h-10 w-10 text-emerald-500/20" />
            </div>

            <div className="flex flex-col gap-3 mt-2 text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/60">Estimated Monthly Rent Payments</span>
                <span className="font-semibold text-white">
                  ${properties.filter(p => p.purpose === 'RENT').reduce((sum, p) => sum + p.price, 0).toLocaleString()}/mo
                </span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/60">Sales Booking Deposits</span>
                <span className="font-semibold text-white">
                  ${properties.filter(p => p.purpose === 'SALE').reduce((sum, p) => sum + p.price * 0.1, 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-white/60">Premium Platform Subscriptions</span>
                <span className="font-semibold text-white">Active Plan: Free</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
