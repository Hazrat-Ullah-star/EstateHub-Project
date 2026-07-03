import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  MessageSquare,
  Settings,
  UserCheck,
  Home,
  Heart,
  Calendar,
  Bell,
  Newspaper,
  HelpCircle,
  Calculator,
  Map,
  Building2,
  CreditCard,
  Award,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  roles?: string[];
}

// Buyer/Agent/Owner sidebar — Admin users have their own AdminSidebar
const navItems: NavItem[] = [
  { label: 'Overview', to: '/dashboard', icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
  { label: 'My Bookings', to: '/dashboard/bookings', icon: <Calendar className="h-4.5 w-4.5" /> },
  { label: 'Wishlist', to: '/wishlist', icon: <Heart className="h-4.5 w-4.5" /> },
  { label: 'Browse', to: '/search', icon: <Search className="h-4.5 w-4.5" /> },
  { label: 'Map', to: '/map', icon: <Map className="h-4.5 w-4.5" /> },
  { label: 'Messages', to: '/chat', icon: <MessageSquare className="h-4.5 w-4.5" /> },
  { label: 'Notifications', to: '/notifications', icon: <Bell className="h-4.5 w-4.5" /> },

  { label: 'News', to: '/news', icon: <Newspaper className="h-4.5 w-4.5" /> },
  { label: 'Help', to: '/help', icon: <HelpCircle className="h-4.5 w-4.5" /> },
  { label: 'Mortgage Calc', to: '/mortgage-calculator', icon: <Calculator className="h-4.5 w-4.5" /> },

  { label: 'Profile', to: '/dashboard/profile', icon: <Home className="h-4.5 w-4.5" /> },

  // Agent specific (visible only to AGENT role)
  {
    label: 'Agent Portal',
    to: '/dashboard/agent',
    icon: <UserCheck className="h-4.5 w-4.5" />,
    roles: ['AGENT'],
  },

  // Owner specific (visible only to OWNER role)
  {
    label: 'Owner Portal',
    to: '/dashboard/owner',
    icon: <Building2 className="h-4.5 w-4.5" />,
    roles: ['OWNER'],
  },

  // Payments & Membership
  {
    label: 'Payments',
    to: '/dashboard/payments',
    icon: <CreditCard className="h-4.5 w-4.5" />,
  },
  {
    label: 'Membership',
    to: '/dashboard/membership',
    icon: <Award className="h-4.5 w-4.5" />,
  },

  // Settings
  {
    label: 'Settings',
    to: '/dashboard/settings',
    icon: <Settings className="h-4.5 w-4.5" />,
  },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  const visibleItems = navItems.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  );

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0">
      <div className="glass-card sticky top-24 p-4 flex flex-col gap-1 max-h-[calc(100vh-7rem)] overflow-y-auto">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
          Navigation
        </span>

        {visibleItems.map((item) => {
          const isActive =
            location.pathname === item.to ||
            location.pathname.startsWith(`${item.to}/`);

          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${
                isActive
                  ? 'bg-blue-600/10 text-blue-700 border border-blue-200/50'
                  : 'text-slate-600 hover:bg-white/60 hover:text-blue-600'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}

        {user && (
          <div className="mt-4 pt-4 border-t border-slate-200/50 px-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Signed in as
            </span>
            <p className="text-xs font-bold text-slate-900 mt-1 truncate">
              {user.name}
            </p>
            <p className="text-[10px] text-slate-400 capitalize">
              {user.role.toLowerCase()}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};