import React from 'react'

export default function PlatformHealthInfrastructure() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Platform Health</h1>
        <p className="text-lg text-slate-600 mb-8">Infrastructure and system performance</p>

        {/* Status Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { name: 'API Services', status: 'Healthy', uptime: '99.99%' },
            { name: 'Database', status: 'Healthy', uptime: '99.98%' },
            { name: 'CDN', status: 'Healthy', uptime: '99.97%' },
            { name: 'Cache', status: 'Healthy', uptime: '99.99%' },
          ].map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{service.name}</p>
                  <p className="text-3xl font-bold text-emerald-600 mt-2">✓</p>
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                  {service.uptime}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Resources */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">System Resources</h3>
          <div className="space-y-4">
            {[
              { label: 'CPU Usage', value: 32, max: 100 },
              { label: 'Memory Usage', value: 68, max: 100 },
              { label: 'Disk Usage', value: 45, max: 100 },
            ].map((resource, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-slate-900">{resource.label}</span>
                  <span className="text-slate-600">{resource.value}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${resource.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
