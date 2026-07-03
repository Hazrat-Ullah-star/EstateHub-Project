import React, { useState } from 'react'

export default function ListingApprovalQueue() {
  const [filter, setFilter] = useState('pending')

  const listings = [
    { id: '1', address: '123 Park Ave', agent: 'Maria Lopez', status: 'pending', date: 'Oct 12', issues: 'Photos missing' },
    { id: '2', address: '456 Oak St', agent: 'David Chen', status: 'pending', date: 'Oct 11', issues: 'Description incomplete' },
    { id: '3', address: '789 Elm Rd', agent: 'Alex Kim', status: 'approved', date: 'Oct 10', issues: 'None' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Listing Approval Queue</h1>
        <p className="text-lg text-slate-600 mb-8">Review and approve new property listings</p>

        {/* Filters */}
        <div className="flex gap-3 mb-8">
          {['pending', 'approved', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-4">
          {listings.map((listing) => (
            <div key={listing.id} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{listing.address}</h3>
                  <p className="text-sm text-gray-600">Listed by {listing.agent}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  listing.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {listing.status === 'pending' ? 'Pending Review' : 'Approved'}
                </span>
              </div>
              <div className="text-sm text-gray-600 mb-4">Issues: {listing.issues}</div>
              <div className="flex gap-2">
                <button className="px-4 py-1 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200">Reject</button>
                <button className="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-lg font-semibold hover:bg-emerald-200">Approve</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
