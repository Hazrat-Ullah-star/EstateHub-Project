import React from 'react'

export default function SecurityKycCenter() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Security & KYC Center</h1>
        <p className="text-lg text-slate-600 mb-8">Verification status and compliance information</p>

        {/* Verification Status */}
        <div className="space-y-6 mb-8">
          {[
            { name: 'Email Verification', status: 'verified', date: 'Oct 5' },
            { name: 'Phone Verification', status: 'verified', date: 'Oct 5' },
            { name: 'Identity Verification', status: 'verified', date: 'Oct 6' },
            { name: 'Address Verification', status: 'pending', date: 'Awaiting' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.date}</p>
              </div>
              <span className={`px-4 py-2 rounded-full font-semibold ${
                item.status === 'verified' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {item.status === 'verified' ? '✓ Verified' : 'Pending'}
              </span>
            </div>
          ))}
        </div>

        {/* Security Score */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Security Score</h3>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="text-3xl font-bold text-emerald-600">85%</span>
            </div>
            <p className="text-gray-600">Your account security score is excellent. You have completed most verification steps.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
