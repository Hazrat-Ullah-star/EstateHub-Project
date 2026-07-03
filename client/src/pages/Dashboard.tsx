import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, LayoutDashboard, Home as HomeIcon, CheckCircle, XCircle } from 'lucide-react';
import api from '../api';
import { useAuthStore } from '../store/authStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

export const Dashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  
  const [bookings, setBookings] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      // 1. Load bookings
      const bookingsRes = await api.get('/bookings');
      setBookings(bookingsRes.data);

      // 2. Load properties for owners/agents or all queue for admins
      const statusParam = user?.role === 'ADMIN' ? 'PENDING' : undefined;
      const propertiesRes = await api.get('/properties', {
        params: { status: statusParam },
      });
      
      // Filter for owner/agent if needed
      if (user?.role === 'OWNER') {
        setProperties(propertiesRes.data.filter((p: any) => p.ownerId === user.id));
      } else if (user?.role === 'AGENT') {
        setProperties(propertiesRes.data.filter((p: any) => p.agentId === user.id));
      } else {
        setProperties(propertiesRes.data);
      }
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      loadDashboardData();
    }
  }, [isAuthenticated, user]);

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      loadDashboardData();
    } catch (err) {
      console.error('Error updating booking status:', err);
    }
  };

  const handleApproveProperty = async (id: string) => {
    try {
      await api.patch(`/properties/${id}/approve`);
      loadDashboardData();
    } catch (err) {
      console.error('Error approving property:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Retrieving secure ledger details...</span>
      </div>
    );
  }

  const getBookingBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return <Badge variant="success">Confirmed</Badge>;
      case 'CANCELLED': return <Badge variant="danger">Cancelled</Badge>;
      case 'COMPLETED': return <Badge variant="neutral">Completed</Badge>;
      default: return <Badge variant="warning">Pending Approval</Badge>;
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      {/* Welcome banner */}
      <div className="flex items-center gap-3">
        <LayoutDashboard className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 capitalize">
            {user?.role.toLowerCase()} Control Center
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage listings, scheduled visits, and platform configurations.</p>
        </div>
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="glass-card flex items-center justify-between p-6">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase">Total Visits</span>
            <h4 className="text-2xl font-black text-slate-900 mt-1">{bookings.length}</h4>
          </div>
          <Calendar className="h-8 w-8 text-blue-500/20" />
        </Card>

        {user?.role === 'ADMIN' || user?.role === 'AGENT' || user?.role === 'OWNER' ? (
          <Card className="glass-card flex items-center justify-between p-6">
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase">Active Listings</span>
              <h4 className="text-2xl font-black text-slate-900 mt-1">{properties.length}</h4>
            </div>
            <HomeIcon className="h-8 w-8 text-emerald-500/20" />
          </Card>
        ) : null}
      </div>

      {/* Role Scoped Dashboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
        {/* Bookings visits section */}
        <Card className="glass-card flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
            Visit Scheduling Queue
          </h3>
          
          {bookings.length === 0 ? (
            <span className="text-slate-400 text-xs py-8 text-center">No visits scheduled.</span>
          ) : (
            <div className="flex flex-col gap-4">
              {bookings.map((bk) => (
                <div key={bk.id} className="flex items-center justify-between p-4 bg-slate-100/50 border border-slate-200/20 rounded-lg">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-bold text-slate-900 text-xs truncate capitalize">
                      {bk.property.title}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Date: {bk.date} | Time: {bk.time}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      {getBookingBadge(bk.status)}
                      <span className="text-[9px] text-slate-400 font-medium">User: {bk.user.name}</span>
                    </div>
                  </div>

                  {/* Action buttons for Agents/Owners */}
                  {bk.status === 'PENDING' && (user?.role === 'AGENT' || user?.role === 'OWNER') && (
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleUpdateBookingStatus(bk.id, 'CONFIRMED')}
                        className="p-2 min-w-0 text-emerald-600 hover:text-emerald-700 bg-emerald-50 border-emerald-100 hover:bg-emerald-100/50"
                        variant="secondary"
                      >
                        <CheckCircle className="h-4.5 w-4.5" />
                      </Button>
                      <Button
                        onClick={() => handleUpdateBookingStatus(bk.id, 'CANCELLED')}
                        className="p-2 min-w-0 text-red-600 hover:text-red-700 bg-red-50 border-red-100 hover:bg-red-100/50"
                        variant="secondary"
                      >
                        <XCircle className="h-4.5 w-4.5" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Listings / Approval Queue section */}
        {user?.role === 'ADMIN' || user?.role === 'AGENT' || user?.role === 'OWNER' ? (
          <Card className="glass-card flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
              {user?.role === 'ADMIN' ? 'Approval Queue' : 'My Listings'}
            </h3>

            {properties.length === 0 ? (
              <span className="text-slate-400 text-xs py-8 text-center">No listings.</span>
            ) : (
              <div className="flex flex-col gap-4">
                {properties.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-slate-100/50 border border-slate-200/20 rounded-lg">
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-bold text-slate-900 text-xs truncate capitalize">
                        {p.title}
                      </span>
                      <span className="text-[10px] text-slate-400">{p.address}</span>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge variant={p.status === 'LIVE' ? 'success' : 'warning'}>
                          {p.status}
                        </Badge>
                        <span className="text-[10px] font-black text-slate-900">
                          ${p.price.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Admin Approval actions */}
                    {user?.role === 'ADMIN' && p.status === 'PENDING' && (
                      <Button
                        onClick={() => handleApproveProperty(p.id)}
                        className="px-3.5 py-1.5 font-bold text-xs"
                      >
                        Approve
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        ) : null}
      </div>
    </div>
  );
};
