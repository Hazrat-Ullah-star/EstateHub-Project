import React, { useState } from 'react'

export default function ScheduleVisit() {
  const [visitType, setVisitType] = useState('in-person')
  const [selectedDate, setSelectedDate] = useState(15)
  const [selectedTime, setSelectedTime] = useState('10:00 AM')

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Schedule a Property Visit</h1>
          <p className="text-lg text-slate-600 mt-2">Find your perfect property</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          {/* Visit Type */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">How would you like to visit?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'in-person', label: 'In-Person Visit', icon: '🏠', desc: 'Tour the property' },
                { id: 'virtual', label: 'Virtual Tour', icon: '🎥', desc: 'Video walkthrough' },
                { id: 'hybrid', label: 'Hybrid Visit', icon: '📱', desc: 'Both options' },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setVisitType(option.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    visitType === option.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <span className="text-3xl mb-2 block">{option.icon}</span>
                  <p className="font-semibold text-slate-900">{option.label}</p>
                  <p className="text-xs text-gray-600">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Select a date</h2>
            <div className="border border-slate-200 rounded-lg p-6 bg-slate-50">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900">October 2024</h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1 hover:bg-white rounded">←</button>
                  <button className="px-3 py-1 hover:bg-white rounded">→</button>
                </div>
              </div>

              {/* Calendar */}
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}
                {[
                  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
                ].map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={`py-2 rounded-lg font-semibold text-sm transition-all ${
                      selectedDate === day
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Select a time</h2>
            <div className="space-y-4">
              {['Morning', 'Afternoon'].map((period) => (
                <div key={period}>
                  <p className="text-sm font-semibold text-gray-600 mb-2">{period}</p>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    {(period === 'Morning'
                      ? ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']
                      : ['1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']
                    ).map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                          selectedTime === time
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 border border-slate-200 text-slate-900 hover:bg-slate-200'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Add a message (optional)</h2>
            <textarea
              className="w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
              placeholder="Tell the agent about your interests, budget, or specific requirements..."
            ></textarea>
          </div>

          {/* Confirmation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-sm">
              <strong>📅 Your visit is scheduled for:</strong> <br />
              <span className="text-blue-600">October {selectedDate}, 2024 at {selectedTime}</span>
            </p>
          </div>

          {/* CTA */}
          <div className="flex gap-4">
            <button className="flex-1 bg-slate-200 text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-300">
              Cancel
            </button>
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
