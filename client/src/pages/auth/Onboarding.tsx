import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, Building2, Home, Key, ShoppingBag } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { UserRole } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const ROLES = [
  { value: UserRole.BUYER, label: 'Buyer', desc: 'Looking to purchase property', icon: ShoppingBag },
  { value: UserRole.TENANT, label: 'Tenant', desc: 'Looking to rent property', icon: Key },
  { value: UserRole.OWNER, label: 'Owner', desc: 'List and manage my properties', icon: Home },
  { value: UserRole.AGENT, label: 'Agent', desc: 'Manage listings and leads', icon: Building2 },
];

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { user, checkAuth } = useAuthStore();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<UserRole>(user?.role || UserRole.BUYER);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.patch(`/users/${user.id}`, { name, phone, profileImage });
      await checkAuth();
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to complete onboarding.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500';

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-slate-50 to-blue-50">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <UserCircle className="h-12 w-12 text-blue-600 mx-auto mb-3" />
          <h1 className="text-2xl font-extrabold text-slate-900">Welcome to EstateHub</h1>
          <p className="text-slate-500 text-sm mt-1">Step {step} of 2 — Complete your profile</p>
        </div>

        <Card className="glass-card">
          {step === 1 ? (
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-slate-900 text-sm">Select your role</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROLES.map(({ value, label, desc, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSelectedRole(value)}
                    className={`p-4 rounded-lg border text-left transition ${
                      selectedRole === value
                        ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-blue-300 bg-white'
                    }`}
                  >
                    <Icon className={`h-5 w-5 mb-2 ${selectedRole === value ? 'text-blue-600' : 'text-slate-400'}`} />
                    <p className="font-bold text-sm text-slate-900">{label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400">
                Role was set at registration ({user?.role}). Profile details can be updated below.
              </p>
              <Button onClick={() => setStep(2)} className="w-full">Continue</Button>
            </div>
          ) : (
            <form onSubmit={handleComplete} className="flex flex-col gap-4">
              <h2 className="font-bold text-slate-900 text-sm">Complete your profile</h2>
              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Full Name</label>
                <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Phone</label>
                <input className={inputClass} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Profile Image URL</label>
                <input className={inputClass} value={profileImage} onChange={(e) => setProfileImage(e.target.value)} placeholder="https://..." />
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>Back</Button>
                <Button type="submit" isLoading={loading} className="flex-1">Complete Setup</Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </main>
  );
};

export default Onboarding;
