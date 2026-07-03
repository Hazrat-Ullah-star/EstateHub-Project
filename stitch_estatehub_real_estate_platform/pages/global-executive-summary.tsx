import React from 'react'

export default function GlobalExecutiveSummary() {
  const metrics = [
    { label: 'Global GMV', value: '$2.84B', change: '+24.5%', trend: '📈' },
    { label: 'Active Users', value: '1.2M', change: '+18.3%', trend: '📈' },
    { label: 'Listings', value: '485K', change: '+12.1%', trend: '📈' },
    { label: 'Transactions', value: '52.1K', change: '+31.2%', trend: '📈' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Executive Summary</h1>
          <p className="text-lg text-slate-600 mt-2">Global Platform Performance Dashboard</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((m, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">{m.label}</p>
              <h3 className="text-4xl font-bold text-slate-900 mb-2">{m.value}</h3>
              <p className="text-emerald-600 text-sm font-semibold">{m.trend} {m.change}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm h-64 flex items-center justify-center">
            <p className="text-gray-400">Revenue Trends Chart</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm h-64 flex items-center justify-center">
            <p className="text-gray-400">Regional Performance Map</p>
          </div>
        </div>
      </div>
    </div>
  )
}
