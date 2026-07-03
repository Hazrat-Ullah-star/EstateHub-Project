import React from 'react'

export default function MonetizationRevenue() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Revenue & Monetization</h1>
        <p className="text-lg text-slate-600 mb-8">Track platform revenue streams and growth</p>

        {/* Revenue Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Monthly Revenue</p>
            <h3 className="text-4xl font-bold text-blue-600 mt-2">$825K</h3>
            <p className="text-emerald-600 text-sm font-semibold mt-2">📈 +12% MoM</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Commission Income</p>
            <h3 className="text-4xl font-bold text-emerald-600 mt-2">$542K</h3>
            <p className="text-emerald-600 text-sm font-semibold mt-2">📈 +8.5% MoM</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Premium Subscriptions</p>
            <h3 className="text-4xl font-bold text-orange-600 mt-2">$283K</h3>
            <p className="text-emerald-600 text-sm font-semibold mt-2">📈 +15.3% MoM</p>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm h-96 flex items-center justify-center">
          <p className="text-gray-400 text-lg">Revenue Trend Chart</p>
        </div>
      </div>
    </div>
  )
}
