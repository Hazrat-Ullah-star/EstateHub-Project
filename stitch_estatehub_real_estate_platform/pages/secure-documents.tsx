import React from 'react'

export default function SecureDocuments() {
  const documents = [
    { name: 'Property Deed', date: 'Oct 12', status: 'signed' },
    { name: 'Title Insurance', date: 'Oct 11', status: 'signed' },
    { name: 'Purchase Agreement', date: 'Oct 10', status: 'pending' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Secure Documents</h1>
        <p className="text-lg text-slate-600 mb-8">Encrypted document storage and management</p>

        {/* Security Badge */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-8 flex items-center gap-3">
          <span className="text-2xl">🔐</span>
          <p className="font-semibold text-emerald-700">All documents are encrypted with 256-bit AES encryption</p>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Document</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, idx) => (
                <tr key={idx} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{doc.name}</td>
                  <td className="px-6 py-4">{doc.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      doc.status === 'signed' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {doc.status === 'signed' ? 'Signed' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:underline text-sm">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
