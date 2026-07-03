import React, { useEffect, useState } from 'react';
import { Globe, Shield, Clock } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AuditLog {
  id: string;
  action: string;
  details: string;
  ipAddress?: string;
  createdAt: string;
}

export const InfrastructureGlobalHealth: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/audit', { params: { limit: '50' } }),
      api.get('/users/admin/stats'),
    ])
      .then(([auditRes, statsRes]) => {
        setLogs(auditRes.data.logs || []);
        setTotal(auditRes.data.total || 0);
        setStats(statsRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const regions = [
    { name: 'US-East', latency: '24ms', status: 'operational' },
    { name: 'EU-West', latency: '45ms', status: 'operational' },
    { name: 'AP-South', latency: '62ms', status: 'operational' },
  ];

  const loginEvents = logs.filter((l) => l.action.includes('LOGIN')).length;
  const errorRate = logs.length > 0 ? ((logs.filter((l) => l.action.includes('ERROR')).length / logs.length) * 100).toFixed(2) : '0.00';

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

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Globe className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Global Infrastructure Health</h1>
          <p className="text-slate-500 text-xs mt-0.5">{total} audit events tracked globally</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {regions.map(({ name, latency, status }) => (
          <Card key={name} className="glass-card p-5 text-center">
            <Globe className="h-5 w-5 text-blue-600 mx-auto mb-2" />
            <p className="font-bold text-slate-900">{name}</p>
            <p className="text-xs text-slate-500 mt-1">Latency: {latency}</p>
            <div className="mt-2"><Badge variant="success">{status}</Badge></div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass-card p-5 text-center">
          <Shield className="h-5 w-5 text-emerald-600 mx-auto mb-2" />
          <p className="text-xl font-black">{loginEvents}</p>
          <p className="text-xs text-slate-500">Login Events (24h)</p>
        </Card>
        <Card className="glass-card p-5 text-center">
          <Clock className="h-5 w-5 text-blue-600 mx-auto mb-2" />
          <p className="text-xl font-black">{errorRate}%</p>
          <p className="text-xs text-slate-500">Error Rate</p>
        </Card>
        <Card className="glass-card p-5 text-center">
          <Globe className="h-5 w-5 text-indigo-600 mx-auto mb-2" />
          <p className="text-xl font-black">{stats?.totalUsers || 0}</p>
          <p className="text-xs text-slate-500">Active Users</p>
        </Card>
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Recent Global Events</h3>
        <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
          {logs.slice(0, 8).map((log) => (
            <div key={log.id} className="flex items-center justify-between p-2 text-xs border-b border-slate-100">
              <span className="font-mono text-blue-600">{log.action}</span>
              <span className="text-slate-400">{log.ipAddress || '—'}</span>
            </div>
          ))}
        </div>
        <Button variant="secondary" className="w-full mt-4" onClick={() => window.location.reload()}>Refresh Global Status</Button>
      </Card>
    </div>
  );
};

export default InfrastructureGlobalHealth;
