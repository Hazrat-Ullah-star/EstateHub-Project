import React from 'react'

export default function OwnerDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Property Owner Dashboard</h1>
        <p className="text-lg text-slate-600 mb-8">Manage your properties and rental income</p>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Properties', value: '8', icon: '🏠' },
            { label: 'Monthly Income', value: '$24.5K', icon: '💰' },
            { label: 'Occupancy Rate', value: '94%', icon: '✅' },
            { label: 'Outstanding Payments', value: '$1.2K', icon: '⏰' },
          ].map((kpi, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <p className="text-sm text-gray-600">{kpi.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{kpi.value}</h3>
            </div>
          ))}
        </div>

        {/* Properties List */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-900">Your Properties</h3>
          </div>
          <div className="divide-y divide-slate-200">
            {[
              { name: '123 Park Ave', tenants: 2, income: '$4,500', status: 'occupied' },
              { name: '456 Oak St', tenants: 1, income: '$3,200', status: 'occupied' },
              { name: '789 Elm Rd', tenants: 0, income: '$0', status: 'vacant' },
            ].map((prop, idx) => (
              <div key={idx} className="p-6 hover:bg-slate-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900">{prop.name}</h4>
                    <p className="text-sm text-gray-600">{prop.tenants} tenant(s)</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{prop.income}</p>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      prop.status === 'occupied' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {prop.status === 'occupied' ? 'Occupied' : 'Vacant'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
