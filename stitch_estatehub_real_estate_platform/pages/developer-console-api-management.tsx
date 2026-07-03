import React, { useState } from 'react'
import { withAuth } from '../lib/withAuth'

function DeveloperConsoleApiManagement() {
  const [activeTab, setActiveTab] = useState('keys')
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const keys = [
    { id: 'live_key', name: 'Production Live Key', value: 'sk_live_xyz123abc456def789' },
    { id: 'test_key', name: 'Sandbox Test Key', value: 'sk_test_abc456def789xyz123' },
  ]

  const maskKey = (key: string) => {
    if (key.length <= 12) return '•'.repeat(key.length);
    return key.slice(0, 8) + '•'.repeat(key.length - 12) + key.slice(-4);
  }

  const toggleReveal = (id: string) => {
    setRevealed(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    alert('API Key copied to clipboard!');
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Developer Console</h1>
            <p className="text-lg text-slate-600 mt-2">API Keys, Documentation & Integration Tools</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            + New API Key
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200">
          {['API Keys', 'Documentation', 'Webhooks', 'Rate Limits'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-4 py-2 border-b-2 font-semibold transition-colors ${activeTab === tab.toLowerCase() ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-slate-900'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8">
          <div className="space-y-4">
            {keys.map((key) => (
              <div key={key.id} className="flex flex-col gap-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{key.name}</span>
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="text-slate-700">
                    {revealed[key.id] ? key.value : maskKey(key.value)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleReveal(key.id)}
                      className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-100 text-xs font-semibold"
                    >
                      {revealed[key.id] ? 'Hide' : 'Reveal'}
                    </button>
                    <button
                      onClick={() => handleCopy(key.value)}
                      className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-100 text-xs font-semibold"
                    >
                      Copy
                    </button>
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

export default withAuth(DeveloperConsoleApiManagement, ['ADMIN']);
