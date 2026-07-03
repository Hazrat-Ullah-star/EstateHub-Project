import React, { useEffect, useState } from 'react';
import { ShieldCheck, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

type VerificationState = 'UNVERIFIED' | 'PENDING' | 'VERIFIED';

export const VerificationStatus: React.FC = () => {
  const { user, checkAuth } = useAuthStore();
  const [status, setStatus] = useState<VerificationState>('UNVERIFIED');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/auth/me');
        const verified = res.data.isVerified ?? res.data.verified;
        setStatus(verified ? 'VERIFIED' : 'UNVERIFIED');
      } catch {
        setStatus('UNVERIFIED');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleRequestVerification = async () => {
    if (!user?.id) return;
    setSubmitting(true);
    setMessage('');
    try {
      await api.patch(`/users/${user.id}`, { verificationRequested: true });
      setStatus('PENDING');
      setMessage('Verification request submitted. Our team will review within 2 business days.');
      await checkAuth();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Failed to submit verification request.');
    } finally {
      setSubmitting(false);
    }
  };

  const statusConfig = {
    VERIFIED: { icon: CheckCircle, badge: 'success' as const, label: 'Verified', desc: 'Your identity has been confirmed.' },
    PENDING: { icon: Clock, badge: 'warning' as const, label: 'Pending Review', desc: 'Your documents are being reviewed.' },
    UNVERIFIED: { icon: AlertCircle, badge: 'neutral' as const, label: 'Not Verified', desc: 'Complete verification to unlock full features.' },
  };

  const cfg = statusConfig[status];
  const Icon = cfg.icon;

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
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Verification Status</h1>
          <p className="text-slate-500 text-xs mt-0.5">Track your identity verification progress.</p>
        </div>
      </div>

      <Card className="glass-card flex flex-col items-center text-center gap-4 py-10">
        <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center">
          <Icon className="h-8 w-8 text-blue-600" />
        </div>
        <Badge variant={cfg.badge}>{cfg.label}</Badge>
        <p className="text-slate-600 text-sm max-w-sm">{cfg.desc}</p>
        {status === 'UNVERIFIED' && (
          <Button onClick={handleRequestVerification} isLoading={submitting}>
            Request Verification
          </Button>
        )}
        {message && <p className="text-sm text-emerald-600">{message}</p>}
      </Card>
    </div>
  );
};

export default VerificationStatus;
