import React from 'react'

const categories = [
  { name: 'Residential', icon: '🏠', count: '12,450', color: 'bg-blue-100 text-blue-600' },
  { name: 'Commercial', icon: '🏢', count: '3,280', color: 'bg-orange-100 text-orange-600' },
  { name: 'Industrial', icon: '🏭', count: '1,890', color: 'bg-gray-100 text-gray-600' },
  { name: 'Land', icon: '🌍', count: '2,560', color: 'bg-green-100 text-green-600' },
  { name: 'Apartments', icon: '🏘️', count: '8,340', color: 'bg-purple-100 text-purple-600' },
  { name: 'Luxury', icon: '✨', count: '890', color: 'bg-yellow-100 text-yellow-600' },
]

export default function ExploreCategories() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Explore Property Categories</h1>
        <p className="text-lg text-slate-600 mb-12">Browse properties by category</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`${cat.color} rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow text-center`}
            >
              <div className="text-5xl mb-4">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
              <p className="text-2xl font-bold">{cat.count}</p>
              <p className="text-sm opacity-75">listings available</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
