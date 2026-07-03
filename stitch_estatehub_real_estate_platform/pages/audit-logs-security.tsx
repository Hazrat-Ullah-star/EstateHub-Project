import React, { useState } from 'react'
import { withAuth } from '../lib/withAuth'

interface AuditLog {
  id: string
  user: string
  userId: string
  action: string
  timestamp: string
  date: string
  ip: string
  device: string
  location: string
  riskScore: number
}

const auditLogs: AuditLog[] = [
  {
    id: '1',
    user: 'Alex Mercer',
    userId: 'usr_982xJp',
    action: 'Multiple Failed Logins',
    timestamp: '10:42:15 AM',
    date: 'Today',
    ip: '192.168.1.104',
    device: 'Unknown Device',
    location: 'Moscow, RU',
    riskScore: 98,
  },
  {
    id: '2',
    user: 'System Process',
    userId: 'sys_admin_01',
    action: 'Purge Old Logs',
    timestamp: '09:00:01 AM',
    date: 'Today',
    ip: 'Internal VPC',
    device: 'Server',
    location: 'AWS eu-west-1',
    riskScore: 12,
  },
  {
    id: '3',
    user: 'Sarah Jenkins',
    userId: 'usr_714bVq',
    action: 'Large Wire Transfer',
    timestamp: '08:15:22 AM',
    date: 'Today',
    ip: '104.22.18.5',
    device: 'MacBook Pro',
    location: 'London, UK',
    riskScore: 65,
  },
]

function AuditLogsSecurity() {
  const [selectedLog, setSelectedLog] = useState(auditLogs[0])

  return (
    <div className="flex h-screen w-full bg-slate-50">
      {/* Sidebar */}
      <nav className="w-64 fixed left-0 top-0 h-screen bg-white border-r border-slate-200 shadow-sm p-6 flex flex-col z-40">
        <div className="mb-8 px-2">
          <h1 className="text-2xl font-bold text-blue-600">EstateHub</h1>
          <p className="text-sm text-gray-600">Enterprise Suite</p>
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-blue-50 transition-colors">
            <span>📊</span> Control Center
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-blue-50 transition-colors">
            <span>💳</span> Monetization
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-100 text-blue-600 rounded-lg font-bold">
            <span>🔒</span> Audit Logs
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg hover:bg-blue-50 transition-colors">
            <span>📈</span> Infrastructure
          </a>
        </div>
        <div className="mt-auto pt-4 border-t border-slate-200">
          <div className="px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-sm text-gray-700">System Status: Healthy</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-64 flex-1 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-slate-200 bg-white shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Security Monitoring</h2>
          <span className="text-sm text-gray-600">Live Feed: US-East-1 Region</span>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Left: Main Table */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {/* Threat Alert */}
            <div className="bg-white rounded-lg p-6 border-l-4 border-red-500 flex justify-between items-center shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-xl">
                  ⚠️
                </div>
                <div>
                  <p className="text-xs text-red-600 font-bold uppercase">Current Threat Level</p>
                  <h3 className="text-xl font-bold text-slate-900">Elevated Risk Detected</h3>
                </div>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                Initiate Lockdown
              </button>
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              <button className="px-4 py-1.5 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors">
                All Events
              </button>
              <button className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition-colors">
                High-Risk
              </button>
              <button className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition-colors">
                Admin Actions
              </button>
            </div>

            {/* Logs Table */}
            <div className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Timestamp</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Network</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`border-t border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${
                        selectedLog.id === log.id ? 'bg-red-50' : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900">{log.userId}</p>
                          <p className="text-xs text-gray-600">{log.user}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">{log.action}</td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-900">{log.timestamp}</p>
                        <p className="text-xs text-gray-600">{log.date}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-mono text-xs text-slate-900">{log.ip}</p>
                        <p className="text-xs text-gray-600">{log.location}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            log.riskScore > 70
                              ? 'bg-red-100 text-red-700'
                              : log.riskScore > 30
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {log.riskScore}/100
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Incident Details */}
          {selectedLog && (
            <aside className="w-80 bg-white border-l border-slate-200 p-6 overflow-y-auto shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Incident Details</h3>

              {/* AI Alert */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm mb-2">
                  🤖 AI Anomaly Detection
                </div>
                <p className="text-sm text-red-800 leading-relaxed">
                  Unusual login pattern detected. {selectedLog.riskScore} consecutive failed attempts from {selectedLog.location}.
                </p>
              </div>

              {/* Entity Info */}
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="text-xs font-bold text-gray-600 mb-4 uppercase">Target Entity</h4>
                <p className="font-semibold text-slate-900">{selectedLog.user}</p>
                <p className="text-xs text-gray-600 font-mono mb-3">{selectedLog.userId}</p>
                <div className="grid grid-cols-2 gap-3 text-sm border-t border-slate-200 pt-3">
                  <div>
                    <p className="text-xs text-gray-600">Account Status</p>
                    <p className="text-red-600 font-semibold">At Risk</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Last Valid Login</p>
                    <p className="font-semibold text-slate-900">2 days ago</p>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  )
}

export default withAuth(AuditLogsSecurity, ['ADMIN']);
