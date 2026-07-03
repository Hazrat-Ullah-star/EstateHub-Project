import React, { useState } from 'react'

export default function UserOnboarding() {
  const [step, setStep] = useState(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Get Started</h1>
          <p className="text-lg text-slate-600 mb-8">Complete setup in just 3 steps</p>
          <div className="flex gap-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-3 rounded-full ${
                  s <= step ? 'bg-blue-600' : 'bg-slate-200'
                } transition-all`}
              ></div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Step 1: Create Your Profile</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Step 2: Verify Phone</h2>
              <div className="space-y-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                  Send Verification Code
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Step 3: Preferences</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                  <span className="text-slate-700">Receive email notifications</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                  <span className="text-slate-700">Accept terms and conditions</span>
                </label>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="flex-1 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-300 disabled:opacity-50"
            >
              Back
            </button>
            <button
              onClick={() => setStep(Math.min(3, step + 1))}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              {step === 3 ? 'Complete Setup' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
