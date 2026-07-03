import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Lock, Mail, AlertCircle } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, error, clearError, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      // Handled by store
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 py-12 bg-slate-50/50 relative">
      <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] rounded-full bg-blue-300/10 blur-[80px]" />
      
      <Card className="w-full max-w-[460px] glass-card p-8 shadow-glass-lg relative z-10">
        <div className="flex flex-col gap-2 mb-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Sign In to EstateHub</h2>
          <p className="text-slate-500 text-sm">Welcome back! Please enter your details below.</p>
        </div>

        {error ? (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200/50 flex items-start gap-2 text-red-700 text-xs font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <div className="flex flex-col gap-1">
              <span>{error}</span>
              <button onClick={clearError} className="underline text-left text-[10px]">Dismiss</button>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <Mail className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Email Address"
              type="email"
              id="email"
              placeholder="e.g. buyer@estatehub.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-[38px] h-4.5 w-4.5 text-slate-400" />
            <Input
              label="Password"
              type="password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full mt-2 py-3 shadow-primary-glow font-semibold">
            Sign In
          </Button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-500 font-medium border-t border-slate-100 pt-6">
          New to the platform?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Create an account
          </Link>
        </div>
      </Card>
    </div>
  );
};
