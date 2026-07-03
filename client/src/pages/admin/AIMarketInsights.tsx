import React, { useEffect, useState } from 'react';
import { Sparkles, Home, DollarSign, Users } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AdminStats {
  totalUsers: number;
  activeListings: number;
  pendingListings: number;
  monthlyRevenue: number;
  totalBookings: number;
}

export const AIMarketInsights: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/admin/stats')
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  const avgPrice = stats ? Math.round(stats.monthlyRevenue / Math.max(stats.activeListings, 1)) : 0;
  const insights = stats ? [
    { label: 'Market Demand', value: stats.totalBookings > 5 ? 'High' : 'Moderate', badge: 'success' as const },
    { label: 'Supply Index', value: `${stats.activeListings} live`, badge: 'info' as const },
    { label: 'Avg Deal Value', value: `$${avgPrice.toLocaleString()}`, badge: 'neutral' as const },
    { label: 'User Growth', value: `${stats.totalUsers} users`, badge: 'info' as const },
  ] : [];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-violet-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">AI Market Insights</h1>
          <p className="text-slate-500 text-xs mt-0.5">AI-derived market intelligence</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.map(({ label, value, badge }) => (
          <Card key={label} className="glass-card flex items-center justify-between p-5">
            <span className="text-sm font-semibold text-slate-700">{label}</span>
            <Badge variant={badge}>{value}</Badge>
          </Card>
        ))}
      </div>

      <Card className="glass-card bg-gradient-to-br from-violet-50 to-blue-50">
        <h3 className="font-bold text-slate-900 text-sm mb-3">AI Recommendation</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Based on current {stats?.activeListings || 0} active listings and {stats?.totalBookings || 0} bookings,
          focus marketing on high-demand segments. Pending listings ({stats?.pendingListings || 0}) should be
          prioritized for approval to increase inventory velocity.
        </p>
        <div className="flex gap-4 mt-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Home className="h-4 w-4" /> {stats?.activeListings} listings
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <DollarSign className="h-4 w-4" /> ${stats?.monthlyRevenue.toLocaleString()} revenue
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Users className="h-4 w-4" /> {stats?.totalUsers} users
          </div>
        </div>
        <Button variant="secondary" className="mt-4" onClick={() => window.location.reload()}>Refresh Insights</Button>
      </Card>
    </div>
  );
};

export default AIMarketInsights;
