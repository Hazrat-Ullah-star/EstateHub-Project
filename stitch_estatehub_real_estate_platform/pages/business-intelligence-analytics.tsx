import React from 'react'

const kpis = [
  { label: 'Total GMV', value: '$124M', change: '+18.2%', icon: '💳' },
  { label: 'Conversion Rate', value: '8.4%', change: '+1.2%', icon: '📊' },
  { label: 'Active Listings Growth', value: '+12%', change: 'Sustainable', icon: '🏠' },
  { label: 'Retention Rate', value: '94%', change: 'Stable', icon: '✅' },
]

export default function BusinessIntelligenceAnalytics() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Advanced Analytics</h1>
          <p className="text-lg text-slate-600 mt-2">Business Intelligence & Strategic Performance Metrics</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg font-semibold hover:bg-slate-50">
            📅 Last 30 Days
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            📥 Export Report
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm text-gray-600">{kpi.label}</span>
              <span className="text-2xl">{kpi.icon}</span>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">{kpi.value}</h3>
            <div className="flex items-center gap-2 text-emerald-600 text-sm">
              📈 {kpi.change}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Heatmap */}
        <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Global Demand Heatmap</h2>
            <button className="text-gray-400 hover:text-gray-600">⋮</button>
          </div>
          <div className="h-96 bg-gradient-to-b from-blue-50 to-slate-50 rounded-lg border border-slate-200 flex items-center justify-center relative">
            <div className="absolute top-1/3 left-1/4 w-20 h-20 bg-orange-300 rounded-full opacity-30 blur-2xl"></div>
            <div className="absolute top-1/2 left-2/3 w-24 h-24 bg-blue-300 rounded-full opacity-30 blur-2xl"></div>
            <div className="absolute bottom-1/4 left-1/2 w-16 h-16 bg-emerald-300 rounded-full opacity-30 blur-2xl"></div>
            <p className="text-gray-500">Global Demand Distribution Map</p>
          </div>
        </div>

        {/* AI Analyst */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
            <span className="text-2xl">🤖</span>
            <div>
              <h3 className="font-bold text-slate-900">EstateHub AI Analyst</h3>
              <p className="text-sm text-blue-600">Live Strategic Insights</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer">
              <h4 className="font-semibold text-slate-900 mb-1">Karachi Conversion Spike</h4>
              <p className="text-sm text-slate-600">Karachi shows 23% higher conversion this week.</p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer">
              <h4 className="font-semibold text-slate-900 mb-1">Strategic Recommendation</h4>
              <p className="text-sm text-slate-600">Increase ad spend in emerging Tier 2 cities.</p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer">
              <h4 className="font-semibold text-slate-900 mb-1">Funnel Bottleneck</h4>
              <p className="text-sm text-slate-600">Visit to Chat drop-off increased by 5%.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion Funnel & Segmentation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Conversion Funnel</h3>
          <div className="space-y-4">
            {[
              { stage: 'Visit', count: '145K', percent: 100, label: 'Visits' },
              { stage: 'Chat', count: '84K', percent: 58, label: 'Chats' },
              { stage: 'Offer', count: '29K', percent: 20, label: 'Offers' },
              { stage: 'Completion', count: '12.2K', percent: 8, label: 'Completions' },
            ].map((stage, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-slate-700">{stage.label}</span>
                  <span className="text-slate-900">{stage.count}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all"
                    style={{ width: `${stage.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">User Segmentation</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-slate-600 mb-2">
                <span>Buyers (45%)</span>
                <span>Tenants (35%)</span>
                <span>Agents (20%)</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
                <div className="bg-blue-600 h-full" style={{ width: '45%' }}></div>
                <div className="bg-orange-400 h-full" style={{ width: '35%' }}></div>
                <div className="bg-gray-400 h-full" style={{ width: '20%' }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-600">High-Value Users</p>
                <p className="text-2xl font-bold text-blue-600">2,450</p>
                <p className="text-xs text-emerald-600 mt-1">📈 15% YoY</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-600">Avg. LTV</p>
                <p className="text-2xl font-bold text-slate-900">$42k</p>
                <p className="text-xs text-slate-600 mt-1">→ Steady</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
