import React, { useState } from 'react'

export default function ForgotPassword() {
  const [step, setStep] = useState(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Reset Your Password</h1>
          <p className="text-gray-600 mb-8">We'll send you an email to reset your password</p>

          {step === 1 && (
            <div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mb-4"
              >
                Send Reset Link
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6 text-center">
                <span className="text-3xl">✅</span>
                <p className="text-emerald-700 font-semibold mt-2">Email sent successfully!</p>
                <p className="text-sm text-emerald-600">Check your inbox for the reset link</p>
              </div>
              <button
                onClick={() => setStep(1)}
                className="w-full bg-slate-200 text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-300"
              >
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
