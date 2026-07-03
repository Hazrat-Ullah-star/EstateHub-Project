import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import api from '../../services/api/axios';
import { Booking, Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

interface BookingWithRelations extends Booking {
  property: Property;
  user?: { id: string; name: string; email: string };
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'CONFIRMED':
      return <Badge variant="success">Confirmed</Badge>;
    case 'CANCELLED':
      return <Badge variant="danger">Cancelled</Badge>;
    case 'COMPLETED':
      return <Badge variant="neutral">Completed</Badge>;
    default:
      return <Badge variant="warning">Pending</Badge>;
  }
};

export const MyBookings: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<BookingWithRelations[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const res = await api.get('/bookings');
        setBookings(res.data);
      } catch (err) {
        console.error('Error loading bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading your bookings...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">My Bookings</h1>
            <p className="text-slate-500 text-xs mt-0.5">Scheduled property visits and tours.</p>
          </div>
        </div>
        <Button onClick={() => navigate('/dashboard/schedule-visit')}>Schedule Visit</Button>
      </div>

      {bookings.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm mb-4">No visits scheduled yet.</p>
          <Button onClick={() => navigate('/search')}>Browse Properties</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map((bk) => (
            <Card key={bk.id} hoverable className="glass-card flex flex-col gap-4">
              <div className="flex gap-4">
                <img
                  src={bk.property?.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=200'}
                  alt={bk.property?.title}
                  className="w-24 h-24 rounded-lg object-cover shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900 text-sm truncate">{bk.property?.title}</h3>
                  <p className="text-xs text-slate-500 truncate">{bk.property?.address}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    {bk.date} at {bk.time}
                  </p>
                  <div className="mt-1">{getStatusBadge(bk.status)}</div>
                </div>
              </div>
              <Button
                variant="secondary"
                className="w-full justify-between"
                onClick={() => navigate(`/dashboard/bookings/${bk.id}`)}
              >
                View Details
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
