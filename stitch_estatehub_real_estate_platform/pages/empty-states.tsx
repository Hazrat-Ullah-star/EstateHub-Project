import React from 'react'

const emptyStates = [
  {
    title: 'No Bookings Yet',
    icon: '📅',
    description: 'You haven\'t scheduled any property visits.',
    action: 'Schedule Your First Visit',
  },
  {
    title: 'No Favorites',
    icon: '❤️',
    description: 'Start saving properties you love to your wishlist.',
    action: 'Explore Properties',
  },
  {
    title: 'No Messages',
    icon: '💬',
    description: 'Start chatting with agents about properties.',
    action: 'Browse Listings',
  },
]

export default function EmptyStates() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Empty State Patterns</h1>
        <p className="text-lg text-slate-600 mb-12">Consistent empty state designs across the platform</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {emptyStates.map((state, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-center hover:shadow-md transition-shadow">
              <div className="text-6xl mb-4">{state.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{state.title}</h3>
              <p className="text-gray-600 mb-6">{state.description}</p>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                {state.action}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
