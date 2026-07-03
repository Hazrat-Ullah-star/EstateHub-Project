import React, { useEffect, useState } from 'react';
import { Shield, FileCheck, Upload, Lock } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Input } from '../../components/Input';

export const SecurityKYC: React.FC = () => {
  const { user, checkAuth } = useAuthStore();
  const [idNumber, setIdNumber] = useState('');
  const [documentType, setDocumentType] = useState('PASSPORT');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/auth/me');
        setVerified(!!(res.data.isVerified || res.data.verified));
      } catch {
        /* ignore */
      }
    };
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      await api.patch(`/users/${user.id}`, {
        kycDocumentType: documentType,
        kycIdNumber: idNumber,
        kycSubmitted: true,
      });
      setMessage('KYC documents submitted for review.');
      await checkAuth();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit KYC information.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl">
      <div className="flex items-center gap-3">
        <Shield className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Security & KYC</h1>
          <p className="text-slate-500 text-xs mt-0.5">Submit identity documents for verification.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Lock, label: 'Encrypted', desc: '256-bit encryption' },
          { icon: FileCheck, label: 'Compliant', desc: 'GDPR ready' },
          { icon: Upload, label: 'Secure Upload', desc: 'Private storage' },
        ].map(({ icon: Icon, label, desc }) => (
          <Card key={label} className="glass-card text-center py-4">
            <Icon className="h-5 w-5 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-900">{label}</p>
            <p className="text-xs text-slate-500">{desc}</p>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-900 text-sm">Identity Verification</h3>
          <Badge variant={verified ? 'success' : 'warning'}>{verified ? 'Verified' : 'Pending'}</Badge>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">Document Type</label>
            <select
              className="form-input px-3.5 py-2.5 text-xs"
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
            >
              <option value="PASSPORT">Passport</option>
              <option value="NATIONAL_ID">National ID</option>
              <option value="DRIVERS_LICENSE">Driver&apos;s License</option>
            </select>
          </div>
          <Input
            id="idNumber"
            label="Document Number"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            placeholder="Enter document number"
            required
          />
          <Button type="submit" isLoading={submitting} disabled={verified}>
            Submit for Review
          </Button>
          {message && <p className="text-sm text-emerald-600">{message}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
      </Card>
    </div>
  );
};

export default SecurityKYC;
