import React, { useEffect, useState } from 'react';
import { 
  UserCheck, 
  UserX, 
  Search, 
  User as UserIcon, 
  Users,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import api from '../../services/api/axios';
import { User } from '@estatehub/shared';

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (err: any) {
      console.error('Error fetching users:', err);
      setError('Failed to fetch user list');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleVerification = async (userId: string, currentStatus: boolean) => {
    try {
      await api.patch(`/users/${userId}`, { isVerified: !currentStatus });
      // Update local state
      setUsers(prev => 
        prev.map(u => u.id === userId ? { ...u, isVerified: !currentStatus } : u)
      );
    } catch (err) {
      console.error('Error toggling verification status:', err);
      alert('Failed to update verification status');
    }
  };

  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-rose-500/10 text-rose-700 border border-rose-200/30';
      case 'AGENT':
        return 'bg-blue-500/10 text-blue-700 border border-blue-200/30';
      case 'OWNER':
        return 'bg-indigo-500/10 text-indigo-700 border border-indigo-200/30';
      case 'BUYER':
        return 'bg-emerald-500/10 text-emerald-700 border border-emerald-200/30';
      default:
        return 'bg-slate-500/10 text-slate-700 border border-slate-200/30';
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = selectedRole === 'ALL' || user.role === selectedRole;
    
    return matchesSearch && matchesRole;
  });

  if (isLoading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[400px] gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500 font-semibold">Loading users...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="min-h-[200px] flex flex-col items-center justify-center text-center gap-4">
        <p className="text-rose-600 text-sm font-semibold">{error}</p>
        <Button onClick={fetchUsers}>Retry</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
          <p className="text-slate-500 text-xs mt-1">Manage system user roles, permissions, and verification statuses.</p>
        </div>
      </div>

      {/* Filters Card */}
      <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search users by name or email..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input w-full pl-10 pr-4 py-2.5 text-xs"
          />
        </div>
        <div className="w-full sm:w-[200px]">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="form-input w-full px-3 py-2.5 text-xs bg-slate-50"
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="AGENT">Agent</option>
            <option value="OWNER">Owner</option>
            <option value="BUYER">Buyer</option>
            <option value="TENANT">Tenant</option>
          </select>
        </div>
      </Card>

      {/* Users List Card */}
      <Card className="p-0 overflow-hidden border border-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/30 transition-colors">
                    {/* User profile image / Name */}
                    <td className="px-6 py-4 font-bold text-slate-900 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                        {user.profileImage ? (
                          <img src={user.profileImage} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <UserIcon className="h-4.5 w-4.5 text-slate-400" />
                        )}
                      </div>
                      <span className="capitalize">{user.name}</span>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 text-slate-500 font-medium">{user.email}</td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-bold tracking-wider ${getRoleBadgeStyle(user.role)}`}>
                        {user.role}
                      </span>
                    </td>

                    {/* Verification Status */}
                    <td className="px-6 py-4">
                      {user.isVerified ? (
                        <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[10px]">
                          <CheckCircle className="h-4 w-4" />
                          Verified
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px]">
                          <XCircle className="h-4 w-4" />
                          Unverified
                        </div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <Button
                        variant={user.isVerified ? 'ghost' : 'secondary'}
                        onClick={() => toggleVerification(user.id, user.isVerified)}
                        className="py-1 px-3 text-[10px] min-w-[90px]"
                      >
                        {user.isVerified ? (
                          <>
                            <UserX className="h-3 w-3" />
                            Unverify
                          </>
                        ) : (
                          <>
                            <UserCheck className="h-3 w-3 text-blue-600" />
                            Verify
                          </>
                        )}
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-medium">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Users className="h-8 w-8 text-slate-300" />
                      <span>No users found matching filters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default UserManagement;
