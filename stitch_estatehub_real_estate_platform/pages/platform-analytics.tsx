import React from 'react'

export default function PlatformAnalytics() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Platform Analytics</h1>
        <p className="text-lg text-slate-600 mb-8">Comprehensive platform performance metrics</p>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Page Views', value: '2.4M', change: '+12%' },
            { label: 'User Sessions', value: '842K', change: '+8.5%' },
            { label: 'Avg. Session Time', value: '4m 23s', change: '+2.1%' },
            { label: 'Bounce Rate', value: '32%', change: '-1.2%' },
          ].map((metric, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <p className="text-sm text-gray-600">{metric.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{metric.value}</h3>
              <p className="text-emerald-600 text-sm font-semibold mt-2">{metric.change}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm h-80 flex items-center justify-center">
            <p className="text-gray-400">Traffic Trends</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm h-80 flex items-center justify-center">
            <p className="text-gray-400">User Demographics</p>
          </div>
        </div>
      </div>
    </div>
  )
}
