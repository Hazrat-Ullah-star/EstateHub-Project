import React from 'react'

const deals = [
  {
    id: '1',
    address: '1042 Ocean View Dr.',
    price: '$1,250,000',
    date: 'Oct 12, 2024',
    buyer: 'Sarah Jenkins',
    seller: 'Marcus Thorne',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1570129477492-45ac003f0d99?w=300&h=200&fit=crop',
  },
  {
    id: '2',
    address: '88 Skyline Blvd, Apt 4C',
    price: '$890,000',
    date: 'Sep 28, 2024',
    buyer: 'David Chen',
    seller: 'Apex Developments',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=300&h=200&fit=crop',
  },
  {
    id: '3',
    address: '245 Maplewood Lane',
    price: '$650,000',
    date: 'Sep 15, 2024',
    buyer: 'The Rivera Family',
    seller: 'Estate Trust',
    rating: 0,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=300&h=200&fit=crop',
  },
]

export default function DealHistoryPortfolio() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Deal History</h1>
          <p className="text-lg text-slate-600 mt-2">Portfolio performance and completed transactions.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg font-semibold hover:bg-slate-100">
            📥 PDF
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg font-semibold hover:bg-slate-100">
            📊 CSV
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm text-gray-600">Total Deals Closed</span>
            <span className="text-2xl">🏠</span>
          </div>
          <h3 className="text-4xl font-bold text-slate-900 mb-2">142</h3>
          <p className="text-emerald-600 text-sm font-semibold">📈 +12% YoY</p>
        </div>
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm text-gray-600">Revenue Generated</span>
            <span className="text-2xl">💰</span>
          </div>
          <h3 className="text-4xl font-bold text-slate-900 mb-2">$4.2M</h3>
          <p className="text-emerald-600 text-sm font-semibold">📈 +8.5% YoY</p>
        </div>
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm text-gray-600">Avg. Deal Value</span>
            <span className="text-2xl">📋</span>
          </div>
          <h3 className="text-4xl font-bold text-slate-900 mb-2">$850k</h3>
          <p className="text-gray-600 text-sm font-semibold">→ Steady</p>
        </div>
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="text-sm text-gray-600">Success Rate</span>
            <span className="text-2xl">✅</span>
          </div>
          <h3 className="text-4xl font-bold text-slate-900 mb-2">94%</h3>
          <p className="text-emerald-600 text-sm font-semibold">📈 +2% YoY</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transactions List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 pb-4">
            <h3 className="text-2xl font-bold text-slate-900">Recent Transactions</h3>
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              View All →
            </a>
          </div>

          <div className="space-y-4">
            {deals.map((deal) => (
              <div
                key={deal.id}
                className="bg-white rounded-lg p-4 flex gap-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <img
                    src={deal.image}
                    alt={deal.address}
                    className="w-32 h-24 object-cover rounded-lg"
                  />
                  <span className="absolute top-2 left-2 bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">
                    Sold
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-slate-900">{deal.address}</h4>
                    <span className="text-lg font-bold text-blue-600">{deal.price}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">📅 Closed {deal.date}</p>
                  <div className="flex justify-between items-center text-sm border-t border-slate-100 pt-3">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-600">Buyer: <span className="font-semibold text-slate-900">{deal.buyer}</span></p>
                      <p className="text-xs text-gray-600">Seller: <span className="font-semibold text-slate-900">{deal.seller}</span></p>
                    </div>
                    {deal.rating > 0 && (
                      <span className="text-blue-600 font-semibold">⭐ {deal.rating} Rating</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* AI Summary */}
          <div className="bg-gradient-to-br from-white to-blue-50 rounded-lg p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🤖</span>
              <h3 className="font-bold text-slate-900">AI Summary</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Your highest conversion rate properties are in <strong>urban apartments</strong> within the downtown sector. Consider focusing marketing spend on this profile.
            </p>
          </div>

          {/* Portfolio Breakdown */}
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Portfolio Breakdown</h3>
            <div className="space-y-4">
              {[
                { label: 'Urban Apartments', percent: 45 },
                { label: 'Suburban Homes', percent: 35 },
                { label: 'Luxury Estates', percent: 20 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-semibold mb-1">
                    <span className="text-slate-900">{item.label}</span>
                    <span className="text-blue-600">{item.percent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performer */}
          <div className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm">
            <div className="relative h-32 bg-gradient-to-b from-blue-500 to-blue-700 flex items-center justify-center">
              <p className="text-white font-bold">Downtown Lofts</p>
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-200">
              <p className="text-sm text-slate-600">Avg. Days on Market: <strong>14</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
