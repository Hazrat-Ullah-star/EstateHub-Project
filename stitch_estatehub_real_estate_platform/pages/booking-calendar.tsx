import React, { useState } from 'react'

interface Booking {
  id: string
  date: string
  time: string
  property: string
  address: string
  client: string
  avatar: string
  status: 'confirmed' | 'pending' | 'cancelled'
  color: string
}

const bookings: Booking[] = [
  {
    id: '1',
    date: 'Today',
    time: '10:00 AM',
    property: 'The Vue Villa',
    address: '123 Coastal Drive',
    client: 'Elena James',
    avatar: 'EJ',
    status: 'confirmed',
    color: 'bg-blue-100 border-blue-200 text-blue-700',
  },
  {
    id: '2',
    date: 'Oct 10',
    time: '2:30 PM',
    property: 'Azure Penthouse',
    address: '45 Skyline Blvd',
    client: 'Michael Smith',
    avatar: 'MS',
    status: 'pending',
    color: 'bg-emerald-100 border-emerald-200 text-emerald-700',
  },
]

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState(12)

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">Bookings & Calendar</h1>
        <p className="text-lg text-slate-600 mt-2">Manage your property tours and client meetings.</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-8">
        <button className="px-6 py-2 bg-white border border-slate-200 text-blue-600 rounded-lg font-semibold hover:bg-slate-50">
          ⚙️ Availability Settings
        </button>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
          + New Booking
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">October 2024</h2>
            <div className="flex bg-slate-100 rounded-lg p-1 gap-1">
              <button className="px-2 py-1 rounded hover:bg-white">←</button>
              <button className="px-3 py-1 text-sm">Today</button>
              <button className="px-2 py-1 rounded hover:bg-white">→</button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            {/* Days Header */}
            <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="p-3 text-center text-sm font-semibold text-gray-600">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 divide-x divide-y divide-slate-200 bg-white">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map((day) => (
                <div
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`p-3 h-20 cursor-pointer hover:bg-slate-50 ${
                    day === 12 ? 'bg-blue-50' : ''
                  } ${day < 3 || day > 31 ? 'bg-slate-100' : ''}`}
                >
                  <p className={`text-sm font-semibold ${day === 12 ? 'text-blue-600' : 'text-slate-900'}`}>
                    {day}
                  </p>
                  {day === 4 && <p className="text-xs bg-blue-100 text-blue-700 px-1 py-0.5 rounded mt-1">10:00 AM</p>}
                  {day === 10 && <p className="text-xs bg-emerald-100 text-emerald-700 px-1 py-0.5 rounded mt-1">2:30 PM</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Upcoming Bookings</h3>
            <a href="#" className="text-blue-600 text-sm font-semibold hover:underline">
              View All
            </a>
          </div>

          <div className="space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${booking.color}`}>
                    ✓ {booking.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                  </span>
                </div>
                <div className="flex gap-3">
                  <img
                    alt="Property"
                    className="w-16 h-16 object-cover rounded-lg"
                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=200&h=200&fit=crop"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{booking.property}</h4>
                    <p className="text-sm text-slate-600">{booking.address}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                        {booking.avatar}
                      </div>
                      <span className="text-xs text-gray-600">{booking.client}</span>
                    </div>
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
