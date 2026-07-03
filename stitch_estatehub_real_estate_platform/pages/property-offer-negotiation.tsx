import React from 'react'

export default function PropertyOfferNegotiation() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Offer Negotiation</h1>
        <p className="text-lg text-slate-600 mb-8">Manage property offers and counteroffers</p>

        {/* Current Offer */}
        <div className="bg-white rounded-lg p-8 border-2 border-blue-500 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Current Offer</h2>
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-sm text-gray-600 mb-2">Offered Price</p>
              <p className="text-4xl font-bold text-blue-600">$850,000</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Ask Price</p>
              <p className="text-4xl font-bold text-slate-900">$950,000</p>
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-1">Gap: $100,000 (10.5%)</p>
            <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
              <div className="bg-orange-400 h-2 rounded-full" style={{ width: '89.5%' }}></div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
              Accept Offer
            </button>
            <button className="flex-1 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-300">
              Counter Offer
            </button>
          </div>
        </div>

        {/* Negotiation History */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Negotiation History</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <p className="font-semibold text-slate-900">Offer: $850,000</p>
              <p className="text-sm text-gray-600">Oct 12, 2:30 PM</p>
            </div>
            <div className="border-l-4 border-slate-300 pl-4 py-2">
              <p className="font-semibold text-slate-900">Counter: $920,000</p>
              <p className="text-sm text-gray-600">Oct 11, 9:15 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
