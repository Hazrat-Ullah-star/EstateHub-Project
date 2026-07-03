import React from 'react'

export default function ReportsFraudManagement() {
  const reports = [
    { id: '1', type: 'Suspicious Listing', date: 'Oct 12', status: 'investigating' },
    { id: '2', type: 'Fake Payment', date: 'Oct 11', status: 'resolved' },
    { id: '3', type: 'Account Violation', date: 'Oct 10', status: 'resolved' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Fraud Management</h1>
        <p className="text-lg text-slate-600 mb-8">Monitor and manage suspicious reports</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Active Cases</p>
            <h3 className="text-4xl font-bold text-orange-600 mt-2">3</h3>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Resolved This Month</p>
            <h3 className="text-4xl font-bold text-emerald-600 mt-2">12</h3>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Safety Score</p>
            <h3 className="text-4xl font-bold text-blue-600 mt-2">94%</h3>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Report Type</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{report.type}</td>
                  <td className="px-6 py-4">{report.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      report.status === 'investigating' ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {report.status === 'investigating' ? 'Investigating' : 'Resolved'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
