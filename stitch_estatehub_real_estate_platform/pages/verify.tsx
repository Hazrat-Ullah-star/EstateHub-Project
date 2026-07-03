import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Verification() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleOtpChange = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementsByClassName('otp-field')[index + 1] as HTMLInputElement;
      nextInput?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful OTP verification and redirect to dashboard
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-4">
            <span className="text-3xl">✉️</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Verify your email</h1>
          <p className="mt-2 text-sm text-slate-600">We sent a code to your email. Enter it below to verify your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Verification code</label>
            <div className="flex gap-2 justify-center">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  autoComplete="one-time-code"
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  className="otp-field h-12 w-12 rounded-lg border border-slate-200 text-center text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>
          </div>

          <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            Verify account
          </button>

          <div className="text-center">
            <p className="text-sm text-slate-600">
              Didn't receive the code?{' '}
              <button type="button" className="font-semibold text-blue-600 hover:text-blue-700">
                Resend
              </button>
            </p>
          </div>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-6 text-center">
          <Link href="/login" className="text-sm text-blue-600 hover:text-blue-700">
            Back to login
          </Link>
        </div>
      </div>
    </main>
  );
}
