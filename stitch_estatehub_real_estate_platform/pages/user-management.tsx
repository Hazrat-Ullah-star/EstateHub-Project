import React from 'react'
import { withAuth } from '../lib/withAuth'

function UserManagement() {
  const users = [
    { id: '1', name: 'Elena Vasquez', email: 'elena@example.com', role: 'Agent', status: 'active' },
    { id: '2', name: 'James Chen', email: 'james@example.com', role: 'Buyer', status: 'active' },
    { id: '3', name: 'Sarah Smith', email: 'sarah@example.com', role: 'Admin', status: 'active' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">User Management</h1>
            <p className="text-lg text-slate-600 mt-2">Manage platform users and permissions</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            + Add User
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Email</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Role</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{user.name}</td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-700">
                      {user.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:underline text-sm">Edit</button>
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

export default withAuth(UserManagement, ['ADMIN']);
