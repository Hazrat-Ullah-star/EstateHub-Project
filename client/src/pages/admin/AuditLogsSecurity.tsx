import React, { useEffect, useState } from 'react';
import { Shield, Filter, RefreshCw } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AuditLog {
  id: string;
  action: string;
  details: string;
  ipAddress?: string;
  userId?: string;
  createdAt: string;
  user?: { id: string; name: string; email: string; role: string };
}

const ACTION_OPTIONS = ['', 'USER_LOGIN', 'USER_REGISTER'];

export const AuditLogsSecurity: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionFilter, setActionFilter] = useState('');
  const [userIdFilter, setUserIdFilter] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = { limit: '100' };
      if (actionFilter) params.action = actionFilter;
      if (userIdFilter.trim()) params.userId = userIdFilter.trim();
      const res = await api.get('/audit', { params });
      setLogs(res.data.logs);
      setTotal(res.data.total);
    } catch (err) {
      console.error('Error loading audit logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const inputClass =
    'bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500';

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Shield className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Audit Logs & Security</h1>
          <p className="text-slate-500 text-xs mt-0.5">{total} events · filterable audit trail</p>
        </div>
      </div>

      <Card className="glass-card">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-xs font-semibold text-slate-600 flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" /> Action
            </label>
            <select className={inputClass} value={actionFilter} onChange={(e) => setActionFilter(e.target.value)}>
              <option value="">All actions</option>
              {ACTION_OPTIONS.filter(Boolean).map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-xs font-semibold text-slate-600">User ID</label>
            <input
              className={inputClass}
              placeholder="Filter by user ID..."
              value={userIdFilter}
              onChange={(e) => setUserIdFilter(e.target.value)}
            />
          </div>
          <Button onClick={fetchLogs} isLoading={loading}>
            Apply Filters
          </Button>
          <Button variant="secondary" onClick={() => { setActionFilter(''); setUserIdFilter(''); fetchLogs(); }}>
            <RefreshCw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </Card>

      <Card className="glass-card p-0 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-sm text-slate-500">Loading...</div>
        ) : logs.length === 0 ? (
          <p className="text-slate-400 text-sm py-12 text-center">No logs match your filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3 font-bold text-slate-600">Timestamp</th>
                  <th className="px-4 py-3 font-bold text-slate-600">Action</th>
                  <th className="px-4 py-3 font-bold text-slate-600">User</th>
                  <th className="px-4 py-3 font-bold text-slate-600">Details</th>
                  <th className="px-4 py-3 font-bold text-slate-600">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={log.action.includes('LOGIN') ? 'success' : 'info'}>{log.action}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700">{log.user?.name || 'System'}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{log.userId?.slice(0, 8)}...</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 max-w-sm">{log.details}</td>
                    <td className="px-4 py-3 font-mono text-slate-400">{log.ipAddress || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AuditLogsSecurity;
