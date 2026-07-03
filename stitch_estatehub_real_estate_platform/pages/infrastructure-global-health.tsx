import React from 'react'

export default function InfrastructureGlobalHealth() {
  const regions = [
    { name: 'US-East', status: 'Healthy', uptime: '99.99%', latency: '12ms' },
    { name: 'EU-West', status: 'Healthy', uptime: '99.98%', latency: '8ms' },
    { name: 'Asia-Pacific', status: 'Healthy', uptime: '99.97%', latency: '45ms' },
    { name: 'Middle-East', status: 'Degraded', uptime: '99.85%', latency: '120ms' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Infrastructure Health</h1>
          <p className="text-lg text-slate-600 mt-2">Global system status and performance</p>
        </div>

        {/* Overall Status */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Overall System Status</h3>
              <p className="text-gray-600">All systems operational</p>
            </div>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <span className="text-3xl">✅</span>
            </div>
          </div>
        </div>

        {/* Regions Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Region</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Uptime</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Latency</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, idx) => (
                <tr key={idx} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{region.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${region.status === 'Healthy' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {region.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{region.uptime}</td>
                  <td className="px-6 py-4">{region.latency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
