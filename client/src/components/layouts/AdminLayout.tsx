import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LogOut, Settings } from 'lucide-react';
import { AdminSidebar } from '../AdminSidebar';
import { useAuthStore } from '../../store/authStore';
import { NotificationBell } from '../NotificationBell';

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#f1f5f9' }}>
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
          <div className="flex items-center justify-between h-14 px-6">
            {/* Left: Breadcrumb / Title area */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Admin</span>
              <span className="text-slate-300">/</span>
              <span className="text-xs font-semibold text-slate-600">Control Center</span>
            </div>

            {/* Right: Admin controls */}
            <div className="flex items-center gap-3">
              <NotificationBell />

              <Link
                to="/admin/config"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
                title="System Settings"
              >
                <Settings className="h-4.5 w-4.5" />
              </Link>

              <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                <img
                  src={user?.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`}
                  alt="Admin avatar"
                  className="h-8 w-8 rounded-full object-cover border-2 border-indigo-200"
                />
                <div className="hidden sm:flex flex-col">
                  <span className="text-xs font-bold text-slate-800 leading-tight">{user?.name}</span>
                  <span className="text-[10px] text-indigo-600 font-semibold">Administrator</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="ml-2 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-6 py-7 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
