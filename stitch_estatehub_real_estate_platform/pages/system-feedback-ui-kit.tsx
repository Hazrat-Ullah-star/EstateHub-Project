import React from 'react'

export default function SystemFeedbackUIKit() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">UI Feedback Kit</h1>
        <p className="text-lg text-slate-600 mb-8">Design system feedback components</p>

        {/* Feedback Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Success */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Success Feedback</h3>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-semibold text-emerald-900">Operation successful</p>
                <p className="text-sm text-emerald-700">Your changes have been saved</p>
              </div>
            </div>
          </div>

          {/* Error */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Error Feedback</h3>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
              <span className="text-2xl">✕</span>
              <div>
                <p className="font-semibold text-red-900">Error occurred</p>
                <p className="text-sm text-red-700">Please try again later</p>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Warning Feedback</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
              <span className="text-2xl">⚠</span>
              <div>
                <p className="font-semibold text-yellow-900">Warning</p>
                <p className="text-sm text-yellow-700">This action cannot be undone</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Info Feedback</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
              <span className="text-2xl">ⓘ</span>
              <div>
                <p className="font-semibold text-blue-900">Information</p>
                <p className="text-sm text-blue-700">New features available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
