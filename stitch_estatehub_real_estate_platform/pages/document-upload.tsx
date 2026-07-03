import React, { useState } from 'react'

export default function DocumentUpload() {
  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'property_deed.pdf', size: '2.4 MB', date: 'Oct 10' },
    { name: 'inspection_report.pdf', size: '1.8 MB', date: 'Oct 9' },
  ])

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Document Management</h1>
          <p className="text-lg text-slate-600 mt-2">Upload and manage property documents</p>
        </div>

        {/* Upload Area */}
        <div className="bg-white rounded-lg border-2 border-dashed border-slate-300 p-12 mt-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
          <span className="text-5xl block mb-4">📄</span>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Drag and drop files here</h3>
          <p className="text-slate-600 mb-4">or</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            Browse Files
          </button>
          <p className="text-sm text-gray-500 mt-4">Supported: PDF, DOC, DOCX, JPG, PNG (Max 50 MB)</p>
        </div>

        {/* Uploaded Files */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Recent Documents</h3>
          <div className="space-y-2">
            {uploadedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <div>
                    <p className="font-semibold text-slate-900">{file.name}</p>
                    <p className="text-sm text-gray-600">{file.size} • {file.date}</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:underline">Download</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
