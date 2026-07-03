import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, MessageSquare, Search, User, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from './Button';
import { NotificationBell } from './NotificationBell';
import { getRoleDashboard } from '../utils/auth';
import { UserRole } from '@estatehub/shared';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = getRoleDashboard(user?.role);
  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">E</span>
          <span className="font-extrabold text-xl tracking-tight text-slate-900">
            Estate<span className="text-blue-600">Hub</span>
          </span>
        </Link>

        {/* Mid Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          {/* Admin sees only admin-focused nav */}
          {isAdmin ? (
            <>
              <Link to="/admin/dashboard" className="hover:text-indigo-600 transition flex items-center gap-1.5">
                <Shield className="h-4 w-4" /> Admin Panel
              </Link>
              <Link to="/admin/users" className="hover:text-indigo-600 transition">Users</Link>
              <Link to="/admin/properties" className="hover:text-indigo-600 transition">Properties</Link>
              <Link to="/admin/analytics" className="hover:text-indigo-600 transition">Analytics</Link>
            </>
          ) : (
            <>
              <Link to="/" className="hover:text-blue-600 transition flex items-center gap-1.5"><Home className="h-4 w-4" /> Home</Link>
              <Link to="/search" className="hover:text-blue-600 transition flex items-center gap-1.5"><Search className="h-4 w-4" /> Search</Link>
              <Link to="/map" className="hover:text-blue-600 transition flex items-center gap-1.5">Map</Link>
              <Link to="/news" className="hover:text-blue-600 transition flex items-center gap-1.5">News</Link>
              <Link to="/help" className="hover:text-blue-600 transition flex items-center gap-1.5">Help</Link>
              {isAuthenticated && (
                <>
                  <Link to="/chat" className="hover:text-blue-600 transition flex items-center gap-1.5"><MessageSquare className="h-4 w-4" /> Messages</Link>
                  <Link to={dashboardPath} className="hover:text-blue-600 transition flex items-center gap-1.5"><User className="h-4 w-4" /> Dashboard</Link>
                </>
              )}
            </>
          )}
        </div>

        {/* User Account Controls */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              <NotificationBell />
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-900">{user.name}</span>
                <span className={`text-[10px] capitalize font-medium ${isAdmin ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {user.role.toLowerCase()}
                </span>
              </div>
              <img
                src={user.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                alt="Profile"
                className={`h-9 w-9 rounded-full object-cover border-2 ${isAdmin ? 'border-indigo-300' : 'border-slate-200/80'}`}
              />
              <Button variant="ghost" onClick={handleLogout} className="p-2 min-w-0">
                <LogOut className="h-5 w-5 text-slate-500 hover:text-red-600" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
