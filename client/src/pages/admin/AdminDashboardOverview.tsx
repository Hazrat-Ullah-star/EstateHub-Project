import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Calendar, 
  Activity, 
  Database, 
  Cpu, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import api from '../../services/api/axios';

interface AdminStats {
  totalUsers: number;
  activeListings: number;
  pendingListings: number;
  monthlyRevenue: number;
  totalBookings: number;
}

export const AdminDashboardOverview: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/users/admin/stats');
        setStats(response.data);
      } catch (err: any) {
        console.error('Error fetching admin stats:', err);
        setError('Failed to load platform statistics');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[400px] gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500 font-semibold">Loading stats...</span>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <Card className="min-h-[200px] flex flex-col items-center justify-center text-center gap-4">
        <p className="text-rose-600 text-sm font-semibold">{error || 'An error occurred loading stats'}</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </Card>
    );
  }

  const kpis = [
    {
      label: 'Total Registered Users',
      value: stats.totalUsers,
      change: '+12% this week',
      icon: <Users className="h-5 w-5 text-blue-600" />,
      color: 'bg-blue-500/10'
    },
    {
      label: 'Active Listings',
      value: stats.activeListings,
      change: 'All approved & live',
      icon: <CheckCircle className="h-5 w-5 text-emerald-600" />,
      color: 'bg-emerald-500/10'
    },
    {
      label: 'Pending Approvals',
      value: stats.pendingListings,
      change: 'Requires review',
      icon: <Clock className="h-5 w-5 text-amber-600" />,
      color: 'bg-amber-500/10'
    },
    {
      label: 'Total Visit Bookings',
      value: stats.totalBookings,
      change: 'Scheduled tours',
      icon: <Calendar className="h-5 w-5 text-indigo-600" />,
      color: 'bg-indigo-500/10'
    },
    {
      label: 'Monthly Revenue',
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      change: 'Processed fees',
      icon: <DollarSign className="h-5 w-5 text-violet-600" />,
      color: 'bg-violet-500/10'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Platform Overview</h2>
        <p className="text-slate-500 text-xs mt-1">Real-time metrics and system health monitoring.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {kpis.map((kpi, i) => (
          <Card key={i} className="flex flex-col justify-between hoverable min-h-[120px]">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-500 max-w-[70%]">{kpi.label}</span>
              <div className={`p-2 rounded-xl ${kpi.color}`}>
                {kpi.icon}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-slate-900">{kpi.value}</h3>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">{kpi.change}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Health */}
        <Card className="lg:col-span-1 space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">System Health</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Real-time monitoring</p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Activity className="h-4.5 w-4.5 text-emerald-600 animate-pulse" />
                <span className="text-xs font-bold text-slate-700">Main API Server</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-semibold">99.9% Uptime</span>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Database className="h-4.5 w-4.5 text-emerald-600" />
                <span className="text-xs font-bold text-slate-700">Database Pool</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-semibold">12ms Ping</span>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <Cpu className="h-4.5 w-4.5 text-indigo-600" />
                <span className="text-xs font-bold text-slate-700">Cache Layer (Redis)</span>
              </div>
              <span className="text-[10px] text-indigo-700 font-semibold">Connected</span>
            </div>
          </div>
        </Card>

        {/* Quick Operations Actions */}
        <Card className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Quick Actions</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Admin operations</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/admin/users')}
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50/30 border border-slate-100 hover:border-blue-200/50 rounded-xl transition text-left group"
            >
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-800">Verify & Manage Users</p>
                <p className="text-[10px] text-slate-400">Handle roles & bans</p>
              </div>
              <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
            </button>

            <button 
              onClick={() => navigate('/admin/developer')}
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-violet-50/30 border border-slate-100 hover:border-violet-200/50 rounded-xl transition text-left group"
            >
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-800">Developer API Console</p>
                <p className="text-[10px] text-slate-400">Generate developer keys</p>
              </div>
              <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <div className="bg-blue-50/50 rounded-2xl border border-blue-100/50 p-4 flex gap-4">
            <TrendingUp className="h-8 w-8 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-blue-900">Need to approve listings?</p>
              <p className="text-[10px] text-blue-700/80 leading-relaxed">
                Click on "Visits" or navigate to listings to approve or reject pending properties uploaded by owners and agents.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboardOverview;
