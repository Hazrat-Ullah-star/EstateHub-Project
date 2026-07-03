import React, { useEffect, useState } from 'react';
import { BarChart3, Users, Home, Clock, DollarSign, Calendar } from 'lucide-react';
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

export const PlatformAnalytics: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await api.get('/users/admin/stats');
        setStats(res.data);
      } catch {
        setError('Failed to load platform analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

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

  if (error || !stats) {
    return (
      <Card className="glass-card text-center py-12">
        <p className="text-red-600 text-sm mb-4">{error}</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </Card>
    );
  }

  const maxVal = Math.max(
    stats.totalUsers,
    stats.activeListings,
    stats.pendingListings,
    stats.totalBookings,
    stats.monthlyRevenue / 1000,
    1
  );

  const metrics = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-500' },
    { label: 'Active Listings', value: stats.activeListings, icon: Home, color: 'bg-emerald-500' },
    { label: 'Pending Listings', value: stats.pendingListings, icon: Clock, color: 'bg-amber-500' },
    { label: 'Total Bookings', value: stats.totalBookings, icon: Calendar, color: 'bg-indigo-500' },
    { label: 'Revenue ($)', value: stats.monthlyRevenue, icon: DollarSign, color: 'bg-violet-500' },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <BarChart3 className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Platform Analytics</h1>
          <p className="text-slate-500 text-xs mt-0.5">Real-time platform metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {metrics.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="glass-card flex flex-col gap-2 p-6">
            <Icon className="h-5 w-5 text-blue-600" />
            <span className="text-xs text-slate-400 font-semibold uppercase">{label}</span>
            <h4 className="text-2xl font-black text-slate-900">
              {label.includes('Revenue') ? `$${value.toLocaleString()}` : value.toLocaleString()}
            </h4>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-6">Metrics Overview</h3>
        <div className="flex flex-col gap-5">
          {metrics.map(({ label, value, color }) => {
            const barWidth = label.includes('Revenue')
              ? Math.round((value / 1000 / maxVal) * 100)
              : Math.round((value / maxVal) * 100);
            return (
              <div key={label} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">{label}</span>
                  <span className="font-black text-slate-900">
                    {label.includes('Revenue') ? `$${value.toLocaleString()}` : value.toLocaleString()}
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${color} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.max(barWidth, 4)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default PlatformAnalytics;
