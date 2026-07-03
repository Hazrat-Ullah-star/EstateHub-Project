import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { ensureCsrfToken } from '../../services/api/axios';
import { Button } from '../../components/Button';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await ensureCsrfToken();
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full bg-background text-on-background font-body-md items-center justify-center p-margin-mobile">
      <div className="w-full max-w-[440px] bg-surface-container-lowest/70 backdrop-blur-[20px] border border-outline-variant/30 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-md lg:p-lg">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-base">Reset Password</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Enter your email and we'll send you a recovery link.</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-sm">
            {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
            <div className="flex flex-col gap-base relative">
              <label htmlFor="email" className="font-label-md text-label-md text-on-surface">Email Address</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-outline">mail</span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-3 pl-10 pr-4 border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                  required
                />
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full mt-xs">
              Send Recovery Link
            </Button>
          </form>
        ) : (
          <div className="text-center bg-primary-container/10 p-4 rounded-lg">
            <span className="material-symbols-outlined text-primary text-4xl mb-2">mark_email_read</span>
            <h3 className="font-headline-md text-primary mb-1">Check your email</h3>
            <p className="text-sm text-on-surface-variant mb-4">
              If that email exists, a password reset link has been sent to {email}
            </p>
            <Link to="/login" className="text-primary font-semibold text-sm hover:underline">Back to Login</Link>
          </div>
        )}

        {!submitted && (
          <div className="mt-xl text-center">
            <Link to="/login" className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors">Return to Login</Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default ForgotPassword;
