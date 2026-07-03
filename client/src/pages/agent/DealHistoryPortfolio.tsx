import React, { useEffect, useState } from 'react';
import { Briefcase, Home } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Booking, Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

interface CompletedBooking extends Booking {
  property: Property;
  user?: { id: string; name: string; email: string };
}

export const DealHistoryPortfolio: React.FC = () => {
  const { user } = useAuthStore();
  const [deals, setDeals] = useState<CompletedBooking[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const [bookingsRes, liveRes] = await Promise.all([
          api.get('/bookings'),
          api.get('/properties', { params: { status: 'LIVE' } }),
        ]);
        setDeals((bookingsRes.data as CompletedBooking[]).filter((b) => b.status === 'COMPLETED'));
        setProperties((liveRes.data as Property[]).filter((p) => p.agentId === user.id));
      } catch (err) {
        console.error('Error loading deal history:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Briefcase className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Deal History & Portfolio</h1>
          <p className="text-slate-500 text-xs mt-0.5">Completed bookings and active portfolio</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-card flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3 flex items-center gap-2">
            <Briefcase className="h-4 w-4" /> Completed Deals ({deals.length})
          </h3>
          {deals.length === 0 ? (
            <p className="text-slate-400 text-xs py-6 text-center">No completed deals yet.</p>
          ) : (
            deals.map((deal) => (
              <div key={deal.id} className="p-4 bg-slate-50 rounded-lg flex flex-col gap-1">
                <p className="font-bold text-slate-900 text-xs">{deal.property?.title}</p>
                <p className="text-[10px] text-slate-500">{deal.date} · {deal.user?.name}</p>
                <Badge variant="neutral">Completed</Badge>
              </div>
            ))
          )}
        </Card>

        <Card className="glass-card flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3 flex items-center gap-2">
            <Home className="h-4 w-4" /> Live Portfolio ({properties.length})
          </h3>
          {properties.length === 0 ? (
            <p className="text-slate-400 text-xs py-6 text-center">No live properties.</p>
          ) : (
            properties.map((prop) => (
              <div key={prop.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <img
                  src={prop.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=80'}
                  alt={prop.title}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 text-xs truncate">{prop.title}</p>
                  <p className="text-[10px] text-blue-600 font-extrabold">${prop.price.toLocaleString()}</p>
                </div>
                <Badge variant="success">Live</Badge>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
};

export default DealHistoryPortfolio;
