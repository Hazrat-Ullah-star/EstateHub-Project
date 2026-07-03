import React from 'react'

export default function LeadManagementDashboard() {
  const leads = [
    { id: '1', name: 'Elena Vasquez', status: 'Active', date: 'Oct 12', budget: '$500k+', source: 'Website' },
    { id: '2', name: 'James Mitchell', status: 'Interested', date: 'Oct 11', budget: '$750k+', source: 'Referral' },
    { id: '3', name: 'Sophia Chen', status: 'Contacted', date: 'Oct 10', budget: '$1M+', source: 'Ad Campaign' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Lead Management</h1>
        <p className="text-lg text-slate-600 mb-8">Track and manage potential buyers and renters</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[{ label: 'Total Leads', value: '248', icon: '👥' }, { label: 'Active', value: '42', icon: '🔥' }, { label: 'Conversion Rate', value: '18%', icon: '📈' }, { label: 'Avg Response', value: '2h', icon: '⏱️' }].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <p className="text-sm text-gray-600">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Budget</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Source</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Added</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <td className="px-6 py-4 font-semibold text-slate-900">{lead.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{lead.budget}</td>
                  <td className="px-6 py-4 text-gray-600">{lead.source}</td>
                  <td className="px-6 py-4 text-gray-600">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
