import React, { useEffect, useState } from 'react';
import { Shield, Star, Award, Lock } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const VerificationTrust: React.FC = () => {
  const { user } = useAuthStore();
  const [trustScore, setTrustScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [profileRes, bookingsRes] = await Promise.all([
          api.get('/auth/me'),
          api.get('/bookings').catch(() => ({ data: [] })),
        ]);
        let score = 20;
        if (profileRes.data.name) score += 15;
        if (profileRes.data.phone) score += 15;
        if (profileRes.data.profileImage) score += 10;
        if (profileRes.data.isVerified || profileRes.data.verified) score += 30;
        if (bookingsRes.data.length > 0) score += 10;
        setTrustScore(Math.min(score, 100));
      } catch {
        setTrustScore(20);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const trustLevel = trustScore >= 80 ? 'Excellent' : trustScore >= 50 ? 'Good' : 'Building';
  const trustBadge = trustScore >= 80 ? 'success' : trustScore >= 50 ? 'info' : 'warning';

  const factors = [
    { label: 'Profile completeness', done: !!user?.name && !!user?.phone, icon: Star },
    { label: 'Identity verified', done: trustScore >= 80, icon: Shield },
    { label: 'Active engagement', done: trustScore >= 60, icon: Award },
    { label: 'Secure account', done: true, icon: Lock },
  ];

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
        <Shield className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Trust Score</h1>
          <p className="text-slate-500 text-xs mt-0.5">Your credibility on the EstateHub platform.</p>
        </div>
      </div>

      <Card className="glass-card text-center py-8">
        <p className="text-5xl font-black text-blue-600">{trustScore}</p>
        <div className="mt-3"><Badge variant={trustBadge as 'success' | 'info' | 'warning'}>{trustLevel}</Badge></div>
        <div className="mt-4 mx-auto w-full max-w-xs h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${trustScore}%` }} />
        </div>
      </Card>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Trust Factors</h3>
        <div className="flex flex-col gap-3">
          {factors.map(({ label, done, icon: Icon }) => (
            <div key={label} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-slate-700">{label}</span>
              </div>
              <Badge variant={done ? 'success' : 'neutral'}>{done ? 'Complete' : 'Incomplete'}</Badge>
            </div>
          ))}
        </div>
        <Button variant="secondary" className="w-full mt-4" onClick={() => window.location.href = '/dashboard/profile'}>
          Improve Profile
        </Button>
      </Card>
    </div>
  );
};

export default VerificationTrust;
