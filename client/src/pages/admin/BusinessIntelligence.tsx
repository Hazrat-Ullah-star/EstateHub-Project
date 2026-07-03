import React, { useEffect, useState } from 'react';
import { Briefcase, Users, Home, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

interface AdminStats {
  totalUsers: number;
  activeListings: number;
  pendingListings: number;
  monthlyRevenue: number;
  totalBookings: number;
}

const Spinner = () => (
  <div className="flex flex-col items-center justify-center py-40 gap-3">
    <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  </div>
);

export const BusinessIntelligence: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (!stats) {
    return (
      <Card className="glass-card text-center py-12">
        <p className="text-red-600 text-sm mb-4">Failed to load BI data.</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </Card>
    );
  }

  const kpis = [
    { label: 'User Base', value: stats.totalUsers, icon: Users, trend: '+12%' },
    { label: 'Active Inventory', value: stats.activeListings, icon: Home, trend: '+5%' },
    { label: 'Conversion Rate', value: `${Math.round((stats.totalBookings / Math.max(stats.totalUsers, 1)) * 100)}%`, icon: TrendingUp, trend: '+2%' },
    { label: 'Monthly Revenue', value: `$${stats.monthlyRevenue.toLocaleString()}`, icon: DollarSign, trend: '+8%' },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Briefcase className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Business Intelligence</h1>
          <p className="text-slate-500 text-xs mt-0.5">Executive KPI dashboard</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map(({ label, value, icon: Icon, trend }) => (
          <Card key={label} className="glass-card p-6">
            <div className="flex items-center justify-between mb-3">
              <Icon className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-bold text-emerald-600">{trend}</span>
            </div>
            <p className="text-xs text-slate-400 uppercase font-semibold">{label}</p>
            <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Pipeline Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-slate-50 rounded-lg">
            <Calendar className="h-5 w-5 text-blue-600 mx-auto mb-2" />
            <p className="text-xl font-black">{stats.totalBookings}</p>
            <p className="text-xs text-slate-500">Bookings</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <Home className="h-5 w-5 text-amber-600 mx-auto mb-2" />
            <p className="text-xl font-black">{stats.pendingListings}</p>
            <p className="text-xs text-slate-500">Pending Approval</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <Users className="h-5 w-5 text-indigo-600 mx-auto mb-2" />
            <p className="text-xl font-black">{stats.totalUsers}</p>
            <p className="text-xs text-slate-500">Total Users</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BusinessIntelligence;
