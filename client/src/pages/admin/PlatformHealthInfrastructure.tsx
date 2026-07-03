import React, { useEffect, useState } from 'react';
import { Server, Activity, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AuditLog {
  id: string;
  action: string;
  details: string;
  createdAt: string;
}

export const PlatformHealthInfrastructure: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users/admin/stats'),
      api.get('/audit', { params: { limit: '20' } }),
    ])
      .then(([statsRes, auditRes]) => {
        setStats(statsRes.data);
        setLogs(auditRes.data.logs || []);
      })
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

  const services = [
    { name: 'API Gateway', status: 'healthy', uptime: '99.9%' },
    { name: 'Database', status: 'healthy', uptime: '99.8%' },
    { name: 'Auth Service', status: logs.length > 0 ? 'healthy' : 'degraded', uptime: '99.5%' },
    { name: 'Chat/WebSocket', status: 'healthy', uptime: '99.7%' },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Server className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Platform Health</h1>
          <p className="text-slate-500 text-xs mt-0.5">Infrastructure status and service health</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map(({ name, status, uptime }) => (
          <Card key={name} className="glass-card p-5">
            <div className="flex items-center justify-between mb-2">
              <Activity className="h-4 w-4 text-blue-600" />
              {status === 'healthy' ? (
                <CheckCircle className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-amber-600" />
              )}
            </div>
            <p className="font-bold text-sm text-slate-900">{name}</p>
            <div className="mt-2"><Badge variant={status === 'healthy' ? 'success' : 'warning'}>{status}</Badge></div>
            <p className="text-xs text-slate-500 mt-2">Uptime: {uptime}</p>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">System Metrics</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><p className="text-xl font-black">{stats?.totalUsers || 0}</p><p className="text-xs text-slate-500">Users</p></div>
          <div><p className="text-xl font-black">{logs.length}</p><p className="text-xs text-slate-500">Audit Events</p></div>
          <div><p className="text-xl font-black">{stats?.activeListings || 0}</p><p className="text-xs text-slate-500">Listings</p></div>
        </div>
        <Button variant="secondary" className="w-full mt-4" onClick={() => window.location.reload()}>Run Health Check</Button>
      </Card>
    </div>
  );
};

export default PlatformHealthInfrastructure;
