import React from 'react'

export default function SystemLogsObservability() {
  const logs = [
    { level: 'info', message: 'User login successful', time: '14:32:15' },
    { level: 'warning', message: 'High API latency detected', time: '14:31:42' },
    { level: 'error', message: 'Database connection timeout', time: '14:30:18' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">System Logs & Observability</h1>
        <p className="text-lg text-slate-600 mb-8">Real-time system monitoring and logging</p>

        {/* Log Levels */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { level: 'Info', count: 2453, color: 'bg-blue-100 text-blue-700' },
            { level: 'Warning', count: 134, color: 'bg-yellow-100 text-yellow-700' },
            { level: 'Error', count: 8, color: 'bg-red-100 text-red-700' },
            { level: 'Debug', count: 1024, color: 'bg-gray-100 text-gray-700' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <p className="text-sm text-gray-600">{item.level}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{item.count}</h3>
            </div>
          ))}
        </div>

        {/* Logs */}
        <div className="bg-slate-900 rounded-lg p-6 font-mono text-sm text-slate-100 h-96 overflow-y-auto shadow-sm">
          {logs.map((log, idx) => (
            <div key={idx} className="mb-2">
              <span className="text-slate-500">{log.time}</span>
              <span className={`ml-4 font-bold ${
                log.level === 'info' ? 'text-blue-400' : log.level === 'warning' ? 'text-yellow-400' : 'text-red-400'
              }`}>
                [{log.level.toUpperCase()}]
              </span>
              <span className="ml-2">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
