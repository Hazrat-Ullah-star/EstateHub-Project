import React, { useEffect, useState } from 'react';
import { FileText, RefreshCw } from 'lucide-react';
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
  user?: { id: string; name: string; email: string; role: string };
}

interface AuditResponse {
  logs: AuditLog[];
  total: number;
  limit: number;
  offset: number;
}

export const SystemLogsObservability: React.FC = () => {
  const [data, setData] = useState<AuditResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/audit', { params: { limit: 100 } });
      setData(res.data);
    } catch (err) {
      console.error('Error loading audit logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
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

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">System Logs</h1>
            <p className="text-slate-500 text-xs mt-0.5">
              {data?.total ?? 0} audit events recorded
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={fetchLogs}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      <Card className="glass-card p-0 overflow-hidden">
        {!data?.logs.length ? (
          <p className="text-slate-400 text-sm py-12 text-center">No audit logs found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3 font-bold text-slate-600">Time</th>
                  <th className="px-4 py-3 font-bold text-slate-600">Action</th>
                  <th className="px-4 py-3 font-bold text-slate-600">User</th>
                  <th className="px-4 py-3 font-bold text-slate-600">Details</th>
                  <th className="px-4 py-3 font-bold text-slate-600">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="info">{log.action}</Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {log.user ? `${log.user.name} (${log.user.role})` : '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-600 max-w-xs truncate">{log.details}</td>
                    <td className="px-4 py-3 text-slate-400 font-mono">{log.ipAddress || '—'}</td>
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

export default SystemLogsObservability;
