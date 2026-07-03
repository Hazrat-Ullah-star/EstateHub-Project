import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  Calendar,
  MessageSquare,
  TrendingUp,
  MapPin,
  ArrowRight,
  Home,
  Bell,
  Bookmark,
  Star,
} from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Property, Booking } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface SavedSearch {
  id: string;
  label: string;
  query: string;
  matches: number;
}

const MOCK_SAVED_SEARCHES: SavedSearch[] = [
  { id: '1', label: '3BR Apartment Dubai Marina', query: '?type=Apartment&beds=3&location=Dubai+Marina', matches: 14 },
  { id: '2', label: 'Villas Under $2M', query: '?type=Villa&maxPrice=2000000', matches: 7 },
];

const QUICK_LINKS = [
  { label: 'Browse Listings', icon: Search, to: '/search', color: 'bg-blue-50 text-blue-600' },
  { label: 'Map Discovery', icon: MapPin, to: '/map', color: 'bg-indigo-50 text-indigo-600' },
  { label: 'My Wishlist', icon: Heart, to: '/wishlist', color: 'bg-rose-50 text-rose-600' },
  { label: 'My Bookings', icon: Calendar, to: '/dashboard/bookings', color: 'bg-amber-50 text-amber-600' },
  { label: 'Messages', icon: MessageSquare, to: '/chat/messages', color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Mortgage Calc', icon: TrendingUp, to: '/mortgage-calculator', color: 'bg-purple-50 text-purple-600' },
];

const STATUS_BADGE: Record<string, React.ReactNode> = {
  PENDING: <Badge variant="warning">Pending</Badge>,
  CONFIRMED: <Badge variant="success">Confirmed</Badge>,
  CANCELLED: <Badge variant="danger">Cancelled</Badge>,
  COMPLETED: <Badge variant="neutral">Completed</Badge>,
};

export const BuyerDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [recentProps, setRecentProps] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<(Booking & { property: Property })[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [propsRes, bookingsRes] = await Promise.all([
        api.get('/properties', { params: { limit: 6, status: 'LIVE' } }),
        api.get('/bookings'),
      ]);
      setRecentProps(propsRes.data?.slice?.(0, 6) ?? propsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error('Buyer dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const upcomingVisits = bookings.filter((b) => b.status === 'CONFIRMED');
  const pendingVisits = bookings.filter((b) => b.status === 'PENDING');

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
            <Home className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Welcome back, {user?.name?.split(' ')[0] ?? 'Explorer'}!
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">Find your perfect home — let's continue your search.</p>
          </div>
        </div>
        <Button onClick={() => navigate('/search')} className="flex items-center gap-2 shrink-0">
          <Search className="h-4 w-4" />
          Search Properties
        </Button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Upcoming Visits', value: upcomingVisits.length, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Pending Requests', value: pendingVisits.length, icon: Bell, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Total Bookings', value: bookings.length, icon: Bookmark, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Properties Viewed', value: recentProps.length, icon: Star, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="glass-card flex items-center justify-between p-5">
            <div>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{label}</span>
              <h4 className="text-2xl font-black text-slate-900 mt-1">{loading ? '—' : value}</h4>
            </div>
            <div className={`h-10 w-10 rounded-xl ${bg} flex items-center justify-center`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="font-bold text-slate-900 text-base mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {QUICK_LINKS.map(({ label, icon: Icon, to, color }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-200/60 bg-white/80 hover:border-slate-300 hover:shadow-sm transition-all group"
            >
              <div className={`h-10 w-10 rounded-xl ${color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-semibold text-slate-600 text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Listings */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-900 text-base">Latest Listings</h2>
            <button
              onClick={() => navigate('/search')}
              className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline"
            >
              View all <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-48 bg-slate-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentProps.map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate(`/properties/${p.id}`)}
                  className="text-left bg-white rounded-xl border border-slate-200/60 overflow-hidden hover:shadow-md hover:border-slate-300 transition-all group"
                >
                  <div className="relative h-32 bg-slate-100 overflow-hidden">
                    <img
                      src={p.images?.[0] ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge variant={p.purpose === 'SALE' ? 'info' : 'success'}>
                        {p.purpose === 'SALE' ? 'For Sale' : 'For Rent'}
                      </Badge>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); api.post('/wishlist', { propertyId: p.id }); }}
                      className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Heart className="h-3.5 w-3.5 text-slate-400 hover:text-rose-500 transition-colors" />
                    </button>
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-slate-900 text-sm truncate">{p.title}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="h-3 w-3 shrink-0" /> {p.address}
                    </p>
                    <p className="font-black text-blue-600 text-sm mt-1.5">
                      ${p.price.toLocaleString()}{p.purpose === 'RENT' ? '/mo' : ''}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Visits + Saved Searches */}
        <div className="flex flex-col gap-5">
          {/* My Visits */}
          <Card className="glass-card flex flex-col gap-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-500" /> My Visit Requests
            </h3>
            {loading ? (
              <div className="space-y-2">
                {[1, 2].map(i => <div key={i} className="h-12 bg-slate-100 rounded-lg animate-pulse" />)}
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-6">
                <Calendar className="h-8 w-8 text-slate-200 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No visits scheduled yet.</p>
                <button
                  onClick={() => navigate('/search')}
                  className="text-xs text-blue-600 font-semibold mt-1 hover:underline"
                >
                  Find a property →
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {bookings.slice(0, 5).map((bk) => (
                  <div key={bk.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/40">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{(bk as any).property?.title ?? 'Property Visit'}</p>
                      <p className="text-[10px] text-slate-500">
                        {bk.date} @ {bk.time}
                      </p>
                    </div>
                    <div className="shrink-0 ml-2">
                      {STATUS_BADGE[bk.status] ?? <Badge variant="neutral">{bk.status}</Badge>}
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => navigate('/dashboard/bookings')}
                  className="text-xs text-blue-600 font-semibold flex items-center justify-center gap-1 hover:underline mt-1"
                >
                  View all <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </Card>

          {/* Saved Searches */}
          <Card className="glass-card flex flex-col gap-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-indigo-500" /> Saved Searches
            </h3>
            <div className="flex flex-col gap-2.5">
              {MOCK_SAVED_SEARCHES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => navigate(`/search${s.query}`)}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/40 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all text-left group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{s.label}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{s.matches} matching results</p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-indigo-500 transition-colors shrink-0 ml-2" />
                </button>
              ))}
              <button
                onClick={() => navigate('/search')}
                className="w-full py-2 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500 font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1"
              >
                <Search className="h-3.5 w-3.5" /> New Search
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
