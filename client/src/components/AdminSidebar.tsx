import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  BarChart3,
  Newspaper,
  AlertTriangle,
  FileText,
  Shield,
  Settings,
  Terminal,
  Activity,
  DollarSign,
  Sliders,
  Brain,
  TrendingUp,
  Globe,
  Award,
  LogOut,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface NavItem {
  label: string;
  to?: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

const adminNavItems: NavItem[] = [
  {
    label: 'Overview',
    to: '/admin/dashboard',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    label: 'User Management',
    to: '/admin/users',
    icon: <Users className="h-4 w-4" />,
  },
  {
    label: 'Property Management',
    to: '/admin/properties',
    icon: <Building2 className="h-4 w-4" />,
  },
  {
    label: 'Analytics',
    icon: <BarChart3 className="h-4 w-4" />,
    children: [
      { label: 'Platform Analytics', to: '/admin/analytics', icon: <TrendingUp className="h-4 w-4" /> },
      { label: 'Business Intelligence', to: '/admin/bi', icon: <Brain className="h-4 w-4" /> },
      { label: 'Executive Summary', to: '/admin/executive', icon: <Award className="h-4 w-4" /> },
      { label: 'AI Market Insights', to: '/admin/ai-insights', icon: <Globe className="h-4 w-4" /> },
      { label: 'Pricing Intelligence', to: '/admin/pricing', icon: <DollarSign className="h-4 w-4" /> },
    ],
  },
  {
    label: 'Revenue',
    to: '/admin/revenue',
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    label: 'News / CMS',
    to: '/admin/news',
    icon: <Newspaper className="h-4 w-4" />,
  },
  {
    label: 'Reports & Fraud',
    to: '/admin/reports',
    icon: <AlertTriangle className="h-4 w-4" />,
  },
  {
    label: 'System',
    icon: <Activity className="h-4 w-4" />,
    children: [
      { label: 'System Logs', to: '/admin/logs', icon: <FileText className="h-4 w-4" /> },
      { label: 'Audit Logs', to: '/admin/audit', icon: <Shield className="h-4 w-4" /> },
      { label: 'Platform Health', to: '/admin/health', icon: <Activity className="h-4 w-4" /> },
      { label: 'Infrastructure', to: '/admin/infrastructure', icon: <Globe className="h-4 w-4" /> },
    ],
  },
  {
    label: 'Configuration',
    icon: <Settings className="h-4 w-4" />,
    children: [
      { label: 'System Config', to: '/admin/config', icon: <Sliders className="h-4 w-4" /> },
      { label: 'Platform Control', to: '/admin/control', icon: <Settings className="h-4 w-4" /> },
      { label: 'Developer Keys', to: '/admin/developer', icon: <Terminal className="h-4 w-4" /> },
    ],
  },
  {
    label: 'Investments',
    to: '/admin/investments',
    icon: <TrendingUp className="h-4 w-4" />,
  },
];

interface NavItemProps {
  item: NavItem;
  depth?: number;
}

const NavItemComponent: React.FC<NavItemProps> = ({ item, depth = 0 }) => {
  const location = useLocation();
  const [open, setOpen] = useState(() =>
    item.children?.some((c) => c.to && location.pathname.startsWith(c.to)) ?? false
  );

  const isActive = item.to
    ? location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
    : false;

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all
            ${open ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
        >
          <span className="flex items-center gap-3">
            {item.icon}
            {item.label}
          </span>
          {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        </button>
        {open && (
          <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l border-white/10 pl-2">
            {item.children.map((child) => (
              <NavItemComponent key={child.label} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.to!}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all
        ${isActive
          ? 'bg-indigo-500/30 text-white border border-indigo-400/30'
          : 'text-slate-300 hover:bg-white/5 hover:text-white'
        }`}
    >
      {item.icon}
      {item.label}
    </Link>
  );
};

export const AdminSidebar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0">
      <div
        className="sticky top-0 h-screen flex flex-col"
        style={{
          background: 'linear-gradient(160deg, #0f172a 0%, #1e1b4b 100%)',
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-900/50">
            E
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight text-white">
              Estate<span className="text-indigo-400">Hub</span>
            </span>
            <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-300/70 mt-0.5">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Admin badge */}
        <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-indigo-500/20 border border-indigo-400/20 flex items-center gap-2">
          <Shield className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-indigo-300 truncate">{user?.name}</p>
            <p className="text-[9px] text-indigo-400/60 font-medium">Platform Administrator</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-0.5">
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 px-3 mb-2">
            Navigation
          </span>
          {adminNavItems.map((item) => (
            <NavItemComponent key={item.label} item={item} />
          ))}
        </nav>

        {/* Logout */}
        <div className="px-4 pb-5 pt-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-400 hover:bg-white/5 hover:text-rose-400 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
