import React, { useState } from 'react';
import { Terminal, Activity, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

const API_ENDPOINTS = [
  { method: 'GET', path: '/api/auth/csrf-token', desc: 'Obtain CSRF token' },
  { method: 'POST', path: '/api/auth/login', desc: 'User login' },
  { method: 'POST', path: '/api/auth/register', desc: 'User registration' },
  { method: 'GET', path: '/api/auth/me', desc: 'Current user profile' },
  { method: 'POST', path: '/api/auth/forgot-password', desc: 'Password reset request' },
  { method: 'POST', path: '/api/auth/verify-otp', desc: 'OTP verification' },
  { method: 'GET', path: '/api/properties', desc: 'List properties' },
  { method: 'POST', path: '/api/properties', desc: 'Create property' },
  { method: 'GET', path: '/api/bookings', desc: 'List bookings' },
  { method: 'POST', path: '/api/bookings', desc: 'Create booking' },
  { method: 'GET', path: '/api/users/admin/stats', desc: 'Admin platform stats' },
  { method: 'GET', path: '/api/audit', desc: 'Audit logs' },
  { method: 'GET', path: '/api/articles', desc: 'List articles' },
  { method: 'GET', path: '/api/support/all', desc: 'All support tickets' },
  { method: 'GET', path: '/health', desc: 'Server health check' },
];

const methodColor = (method: string) => {
  switch (method) {
    case 'GET': return 'info';
    case 'POST': return 'success';
    case 'PUT':
    case 'PATCH': return 'warning';
    case 'DELETE': return 'danger';
    default: return 'neutral';
  }
};

export const DeveloperConsole: React.FC = () => {
  const [healthStatus, setHealthStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [healthData, setHealthData] = useState<{ status?: string; timestamp?: string } | null>(null);

  const runHealthCheck = async () => {
    setHealthStatus('loading');
    try {
      const base = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await axios.get(`${base}/health`);
      setHealthData(res.data);
      setHealthStatus('ok');
    } catch {
      setHealthStatus('error');
      setHealthData(null);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Terminal className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Developer Console</h1>
          <p className="text-slate-500 text-xs mt-0.5">API reference and system diagnostics</p>
        </div>
      </div>

      <Card className="glass-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Activity className="h-6 w-6 text-emerald-500" />
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Server Health Check</h3>
            <p className="text-xs text-slate-500">GET /health on backend server</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {healthStatus === 'ok' && (
            <span className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
              <CheckCircle className="h-4 w-4" /> {healthData?.status} · {healthData?.timestamp && new Date(healthData.timestamp).toLocaleTimeString()}
            </span>
          )}
          {healthStatus === 'error' && (
            <span className="flex items-center gap-1 text-xs text-red-600 font-semibold">
              <XCircle className="h-4 w-4" /> Unreachable
            </span>
          )}
          <Button onClick={runHealthCheck} isLoading={healthStatus === 'loading'} variant="secondary">
            Run Health Check
          </Button>
        </div>
      </Card>

      <Card className="glass-card p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">API Endpoints ({API_ENDPOINTS.length})</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {API_ENDPOINTS.map((ep) => (
            <div key={`${ep.method}-${ep.path}`} className="px-6 py-3 flex items-center gap-4 hover:bg-slate-50/50">
              <Badge variant={methodColor(ep.method) as 'info'}>{ep.method}</Badge>
              <code className="text-xs font-mono text-slate-800 flex-1">{ep.path}</code>
              <span className="text-xs text-slate-500 hidden sm:block">{ep.desc}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default DeveloperConsole;
