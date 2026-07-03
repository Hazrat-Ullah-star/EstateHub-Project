import React from 'react'

const errors = [
  {
    type: 'error',
    title: 'Something went wrong',
    message: 'We encountered an error loading your listings. Please try again.',
    icon: '❌',
    action: 'Retry',
  },
  {
    type: 'warning',
    title: 'Slow connection detected',
    message: 'Your connection is slow. Images may take longer to load.',
    icon: '⚠️',
    action: 'Dismiss',
  },
  {
    type: 'success',
    title: 'Listing published successfully',
    message: 'Your property is now live and visible to buyers.',
    icon: '✅',
    action: 'View Listing',
  },
]

export default function ErrorHandlingFeedback() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Error & Feedback Patterns</h1>
        <p className="text-lg text-slate-600 mb-12">Consistent messaging and feedback design</p>

        <div className="space-y-4">
          {errors.map((err, idx) => {
            const bgColor = err.type === 'error' ? 'bg-red-50 border-red-200' : err.type === 'warning' ? 'bg-yellow-50 border-yellow-200' : 'bg-emerald-50 border-emerald-200'
            const textColor = err.type === 'error' ? 'text-red-700' : err.type === 'warning' ? 'text-yellow-700' : 'text-emerald-700'
            return (
              <div key={idx} className={`${bgColor} border-l-4 rounded-lg p-6 flex justify-between items-center`}>
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{err.icon}</span>
                  <div>
                    <h3 className={`font-bold ${textColor}`}>{err.title}</h3>
                    <p className={`text-sm ${textColor}`}>{err.message}</p>
                  </div>
                </div>
                <button className={`px-4 py-2 ${textColor} font-semibold border rounded hover:opacity-80`}>
                  {err.action}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
