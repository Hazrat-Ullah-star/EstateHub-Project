import React from 'react'

export default function NewsManagementCMS() {
  const articles = [
    { id: '1', title: 'Market Trends Q4 2024', author: 'John Smith', status: 'published', date: 'Oct 12' },
    { id: '2', title: 'Investment Guide for Beginners', author: 'Sarah Lee', status: 'draft', date: 'Oct 11' },
    { id: '3', title: 'Top 10 Properties This Month', author: 'Mike Johnson', status: 'published', date: 'Oct 10' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">News & Articles</h1>
            <p className="text-lg text-slate-600 mt-2">Content Management System</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            + New Article
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Title</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Author</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Date</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{article.title}</td>
                  <td className="px-6 py-4">{article.author}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      article.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {article.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{article.date}</td>
                  <td className="px-6 py-4 text-right"><button className="text-blue-600 hover:underline">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
