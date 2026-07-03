import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Mail, User, Phone, Lock, ShieldAlert } from 'lucide-react';
import { UserRole } from '@estatehub/shared';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, error, clearError, isLoading } = useAuthStore();
  
  useEffect(() => {
    clearError();
  }, [clearError]);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.BUYER);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({ name, email, phone, password, role });
      navigate('/dashboard');
    } catch (err) {
      // Handled by store
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 py-12 bg-slate-50/50 relative">
      <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-indigo-300/10 blur-[80px]" />
      
      <Card className="w-full max-w-[500px] glass-card p-8 shadow-glass-lg relative z-10">
        <div className="flex flex-col gap-2 mb-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Create Your Account</h2>
          <p className="text-slate-500 text-sm">Join EstateHub today. Select your primary platform role.</p>
        </div>

        {error ? (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200/50 flex items-start gap-2 text-red-700 text-xs font-semibold">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <div className="flex flex-col gap-1">
              <span>{error}</span>
              <button onClick={clearError} className="underline text-left text-[10px]">Dismiss</button>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <User className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Full Name"
              type="text"
              id="name"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Email Address"
              type="email"
              id="email"
              placeholder="e.g. name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Phone Number"
              type="tel"
              id="phone"
              placeholder="e.g. +1234567890"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Password"
              type="password"
              id="password"
              placeholder="Min 8 chars, uppercase, number, special char"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
              required
            />
            <ul className="mt-1.5 text-[11px] text-slate-400 space-y-0.5 pl-1">
              <li className={password.length >= 8 ? 'text-green-500' : ''}>• At least 8 characters</li>
              <li className={/[A-Z]/.test(password) ? 'text-green-500' : ''}>• One uppercase letter (A-Z)</li>
              <li className={/[0-9]/.test(password) ? 'text-green-500' : ''}>• One number (0-9)</li>
              <li className={/[^a-zA-Z0-9]/.test(password) ? 'text-green-500' : ''}>• One special character (!@#$...)</li>
            </ul>
          </div>

          {/* Role selector */}
          <div className="flex flex-col gap-1.5 w-full mt-1">
            <label className="text-sm font-semibold text-slate-700">I want to...</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Buy Properties', value: UserRole.BUYER },
                { label: 'Rent Properties', value: UserRole.TENANT },
                { label: 'List my Properties', value: UserRole.OWNER },
                { label: 'Represent Listings', value: UserRole.AGENT },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setRole(opt.value)}
                  className={`px-4 py-3 rounded-lg border text-xs font-bold transition flex items-center justify-center ${
                    role === opt.value
                      ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full mt-4 py-3 shadow-primary-glow font-semibold">
            Create Account
          </Button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-500 font-medium border-t border-slate-100 pt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};
