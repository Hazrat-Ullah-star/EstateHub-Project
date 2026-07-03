import React from 'react'

export default function VerificationTrust() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Verification & Trust</h1>
        <p className="text-lg text-slate-600 mb-8">Build trust through verified credentials</p>

        {/* Trust Score */}
        <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2">Your Trust Score</p>
              <h2 className="text-5xl font-bold text-emerald-600">92%</h2>
              <p className="text-sm text-gray-600 mt-2">Excellent • Highly Trusted Member</p>
            </div>
            <div className="w-32 h-32 rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="text-5xl">✓</span>
            </div>
          </div>
        </div>

        {/* Verification Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: 'Email Verified', icon: '📧', verified: true },
            { name: 'Phone Verified', icon: '📱', verified: true },
            { name: 'ID Verified', icon: '🆔', verified: true },
            { name: 'Background Check', icon: '🔍', verified: false },
          ].map((badge, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-3xl block mb-2">{badge.icon}</span>
                  <h3 className="font-bold text-slate-900">{badge.name}</h3>
                </div>
                {badge.verified ? (
                  <span className="text-3xl text-emerald-600">✓</span>
                ) : (
                  <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200">
                    Verify
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
