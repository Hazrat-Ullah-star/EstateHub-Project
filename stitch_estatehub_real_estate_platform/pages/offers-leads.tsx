import React from 'react'

export default function OffersLeads() {
  const offers = [
    { id: '1', property: '123 Park Ave', buyer: 'Elena James', amount: '$850,000', status: 'pending', date: 'Oct 12' },
    { id: '2', property: '456 Oak St', buyer: 'Michael Chen', amount: '$620,000', status: 'accepted', date: 'Oct 11' },
    { id: '3', property: '789 Elm Rd', buyer: 'Sarah Johnson', amount: '$1.2M', status: 'rejected', date: 'Oct 10' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Offers & Leads</h1>
        <p className="text-lg text-slate-600 mb-8">Manage property offers and buyer leads</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Pending Offers</p>
            <h3 className="text-4xl font-bold text-yellow-600 mt-2">12</h3>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Accepted</p>
            <h3 className="text-4xl font-bold text-emerald-600 mt-2">8</h3>
          </div>
          <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-gray-600">Total Value</p>
            <h3 className="text-4xl font-bold text-blue-600 mt-2">$2.8M</h3>
          </div>
        </div>

        {/* Offers List */}
        <div className="space-y-4">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">{offer.property}</h3>
                  <p className="text-sm text-gray-600">From: {offer.buyer}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{offer.amount}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    offer.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : offer.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {offer.status === 'pending' ? 'Pending' : offer.status === 'accepted' ? 'Accepted' : 'Rejected'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
