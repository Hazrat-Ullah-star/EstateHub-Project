import React, { useEffect, useState } from 'react';
import { Crown, Users, Home, DollarSign, Calendar } from 'lucide-react';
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

export const GlobalExecutiveSummary: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/admin/stats')
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center py-40">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Crown className="h-7 w-7 text-amber-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Global Executive Summary</h1>
          <p className="text-slate-500 text-xs mt-0.5">C-suite platform overview</p>
        </div>
      </div>

      <Card className="glass-card bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8">
        <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">Platform Health Score</p>
        <p className="text-5xl font-black">
          {Math.min(100, Math.round((stats.activeListings * 10 + stats.totalBookings * 5 + stats.totalUsers) / 10))}%
        </p>
        <p className="text-sm text-slate-300 mt-2">All systems operational · {stats.totalUsers} registered users</p>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Users', value: stats.totalUsers },
          { icon: Home, label: 'Listings', value: stats.activeListings },
          { icon: Calendar, label: 'Bookings', value: stats.totalBookings },
          { icon: DollarSign, label: 'Revenue', value: `$${(stats.monthlyRevenue / 1000).toFixed(0)}k` },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} className="glass-card text-center py-5">
            <Icon className="h-5 w-5 text-blue-600 mx-auto mb-2" />
            <p className="text-xl font-black text-slate-900">{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
          </Card>
        ))}
      </div>

      <Button variant="secondary" onClick={() => window.location.reload()}>Refresh Summary</Button>
    </div>
  );
};

export default GlobalExecutiveSummary;
