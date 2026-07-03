import React, { useEffect, useState } from 'react';
import { Settings2, Users, Home, RefreshCw } from 'lucide-react';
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

interface AuditLog {
  id: string;
  action: string;
  details: string;
  createdAt: string;
}

export const PlatformControlCenter: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, auditRes] = await Promise.all([
        api.get('/users/admin/stats'),
        api.get('/audit', { params: { limit: '10' } }),
      ]);
      setStats(statsRes.data);
      setLogs(auditRes.data.logs || []);
    } catch (err) {
      console.error('Error loading control center:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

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

  const controls = [
    { label: 'User Management', status: 'Active', count: stats.totalUsers, icon: Users },
    { label: 'Listing Queue', status: stats.pendingListings > 0 ? 'Action Required' : 'Clear', count: stats.pendingListings, icon: Home },
    { label: 'Revenue Engine', status: 'Running', count: `$${stats.monthlyRevenue.toLocaleString()}`, icon: Settings2 },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Settings2 className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Platform Control Center</h1>
            <p className="text-slate-500 text-xs mt-0.5">Central operations hub</p>
          </div>
        </div>
        <Button variant="secondary" onClick={fetchData}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {controls.map(({ label, status, count, icon: Icon }) => (
          <Card key={label} className="glass-card p-5">
            <Icon className="h-5 w-5 text-blue-600 mb-3" />
            <p className="font-bold text-slate-900 text-sm">{label}</p>
            <p className="text-xl font-black text-slate-900 mt-1">{count}</p>
            <div className="mt-2"><Badge variant={status === 'Action Required' ? 'warning' : 'success'}>{status}</Badge></div>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Recent Audit Events</h3>
        {logs.length === 0 ? (
          <p className="text-slate-500 text-sm">No recent events.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm">
                <span className="font-mono text-xs text-blue-600">{log.action}</span>
                <span className="text-xs text-slate-400">{new Date(log.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default PlatformControlCenter;
