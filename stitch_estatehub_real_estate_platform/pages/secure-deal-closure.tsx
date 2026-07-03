import React from 'react'

export default function SecureDealClosure() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Secure Deal Closure</h1>
        <p className="text-lg text-slate-600 mb-8">Protected transaction finalization</p>

        {/* Deal Status */}
        <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Deal Progress</h2>
          <div className="space-y-6">
            {[
              { step: 1, title: 'Offer Accepted', status: 'complete' },
              { step: 2, title: 'Inspection', status: 'complete' },
              { step: 3, title: 'Financing Approved', status: 'complete' },
              { step: 4, title: 'Title Search', status: 'in-progress' },
              { step: 5, title: 'Closing', status: 'pending' },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                  item.status === 'complete' ? 'bg-emerald-600' : item.status === 'in-progress' ? 'bg-blue-600' : 'bg-gray-300'
                }`}>
                  {item.status === 'complete' ? '✓' : item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-gray-600 capitalize">{item.status.replace('-', ' ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔒</span>
            <div>
              <h3 className="font-bold text-emerald-900">Deal is Secured</h3>
              <p className="text-sm text-emerald-700 mt-1">All parties verified and documents encrypted. Funds held in escrow.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
