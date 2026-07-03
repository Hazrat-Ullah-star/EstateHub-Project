import { useState, type FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api, { ensureCsrfToken } from '../../services/api/axios';
import { Button } from '../../components/Button';

export const OTPVerification: React.FC = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string })?.email || localStorage.getItem('estatehub_pending_email') || '';

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1) value = value.slice(0, 1);
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      const nextInput = document.getElementById('otp-' + (index + 1));
      nextInput?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const otp = code.join('');
    if (otp.length !== 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await ensureCsrfToken();
      await api.post('/auth/verify-otp', { email, code: otp });
      navigate('/onboarding');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full bg-background text-on-background font-body-md items-center justify-center p-margin-mobile">
      <div className="w-full max-w-[440px] bg-surface-container-lowest/70 backdrop-blur-[20px] border border-outline-variant/30 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-md lg:p-lg">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-base">Verify Email</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            We sent a 6-digit code to {email || 'your email'}.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-sm">
          {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg text-center">{error}</p>}
          <div className="flex justify-between gap-2 mb-4">
            {code.map((digit, idx) => (
              <input
                key={idx}
                id={'otp-' + idx}
                type="text"
                autoComplete="one-time-code"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                className="w-12 h-14 text-center text-xl font-bold bg-surface-container-low rounded-lg border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            ))}
          </div>

          <Button type="submit" isLoading={loading} className="w-full mt-xs">
            Verify Account
          </Button>
        </form>

        <div className="mt-xl text-center">
          <p className="font-body-md text-body-md text-on-surface-variant">
            Didn't receive a code?{' '}
            <Link to="/forgot-password" className="text-primary hover:text-primary-container transition-colors font-semibold">
              Resend
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default OTPVerification;
