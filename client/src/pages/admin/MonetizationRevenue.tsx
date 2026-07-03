import React, { useEffect, useState } from 'react';
import { Wallet, DollarSign, TrendingUp, PieChart } from 'lucide-react';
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

export const MonetizationRevenue: React.FC = () => {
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

  const revPerUser = stats.totalUsers > 0 ? Math.round(stats.monthlyRevenue / stats.totalUsers) : 0;
  const revPerBooking = stats.totalBookings > 0 ? Math.round(stats.monthlyRevenue / stats.totalBookings) : 0;
  const streams = [
    { label: 'Listing Fees', amount: Math.round(stats.monthlyRevenue * 0.45), pct: 45 },
    { label: 'Premium Subscriptions', amount: Math.round(stats.monthlyRevenue * 0.30), pct: 30 },
    { label: 'Transaction Commissions', amount: Math.round(stats.monthlyRevenue * 0.25), pct: 25 },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Wallet className="h-7 w-7 text-emerald-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Monetization & Revenue</h1>
          <p className="text-slate-500 text-xs mt-0.5">Revenue breakdown and unit economics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass-card p-6">
          <DollarSign className="h-5 w-5 text-emerald-600 mb-2" />
          <p className="text-xs text-slate-400 uppercase">Monthly Revenue</p>
          <p className="text-2xl font-black text-slate-900">${stats.monthlyRevenue.toLocaleString()}</p>
        </Card>
        <Card className="glass-card p-6">
          <TrendingUp className="h-5 w-5 text-blue-600 mb-2" />
          <p className="text-xs text-slate-400 uppercase">Revenue / User</p>
          <p className="text-2xl font-black text-slate-900">${revPerUser}</p>
        </Card>
        <Card className="glass-card p-6">
          <PieChart className="h-5 w-5 text-violet-600 mb-2" />
          <p className="text-xs text-slate-400 uppercase">Revenue / Booking</p>
          <p className="text-2xl font-black text-slate-900">${revPerBooking}</p>
        </Card>
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Revenue Streams</h3>
        <div className="flex flex-col gap-4">
          {streams.map(({ label, amount, pct }) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700">{label}</span>
                <span className="font-bold text-slate-900">${amount.toLocaleString()} ({pct}%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <Button variant="secondary" className="mt-6" onClick={() => window.location.reload()}>Refresh Data</Button>
      </Card>
    </div>
  );
};

export default MonetizationRevenue;
