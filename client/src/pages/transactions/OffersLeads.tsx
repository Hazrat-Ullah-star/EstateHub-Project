import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Mail, Phone } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

export const OffersLeads: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/bookings');
        setBookings(res.data);
      } catch (err) {
        console.error('Error loading leads:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const leadsByStatus = {
    pending: bookings.filter((b) => b.status === 'PENDING'),
    confirmed: bookings.filter((b) => b.status === 'CONFIRMED'),
    other: bookings.filter((b) => !['PENDING', 'CONFIRMED'].includes(b.status)),
  };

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
        <Target className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Offers & Leads</h1>
          <p className="text-slate-500 text-xs mt-0.5">{bookings.length} total inquiries and offers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Pending Leads', count: leadsByStatus.pending.length, variant: 'warning' as const },
          { label: 'Confirmed Offers', count: leadsByStatus.confirmed.length, variant: 'success' as const },
          { label: 'Closed / Other', count: leadsByStatus.other.length, variant: 'neutral' as const },
        ].map(({ label, count, variant }) => (
          <Card key={label} className="glass-card text-center py-6">
            <p className="text-2xl font-black text-slate-900">{count}</p>
            <div className="mt-2"><Badge variant={variant}>{label}</Badge></div>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Recent Leads</h3>
        {bookings.length === 0 ? (
          <p className="text-slate-500 text-sm">No leads yet. Browse properties to make an offer.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.slice(0, 8).map((bk) => (
              <div
                key={bk.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100"
                onClick={() => navigate(`/dashboard/bookings/${bk.id}`)}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{bk.property?.title}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                    <Mail className="h-3 w-3" /> {bk.user?.email || 'Guest'}
                    <Phone className="h-3 w-3 ml-2" /> {bk.date}
                  </p>
                </div>
                <Badge variant={bk.status === 'CONFIRMED' ? 'success' : bk.status === 'PENDING' ? 'warning' : 'neutral'}>
                  {bk.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default OffersLeads;
