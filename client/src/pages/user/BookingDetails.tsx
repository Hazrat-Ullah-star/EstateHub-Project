import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Calendar, MapPin, ArrowLeft, User as UserIcon } from 'lucide-react';
import api from '../../services/api/axios';
import { Booking, Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

interface BookingWithRelations extends Booking {
  property: Property;
  user?: { id: string; name: string; email: string; phone?: string };
  agent?: { id: string; name: string; email: string; phone?: string };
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

export const BookingDetails: React.FC = () => {
  const { id: routeId } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const queryId = searchParams.get('id');
  const bookingId = routeId || queryId;

  const navigate = useNavigate();
  const [booking, setBooking] = useState<BookingWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const res = await api.get('/bookings');
        const found = res.data.find((b: BookingWithRelations) => b.id === bookingId);
        setBooking(found || null);
      } catch (err) {
        console.error('Error loading booking:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  const handleCancel = async () => {
    if (!booking) return;
    setCancelling(true);
    try {
      await api.patch(`/bookings/${booking.id}/status`, { status: 'CANCELLED' });
      setBooking({ ...booking, status: 'CANCELLED' as Booking['status'] });
    } catch (err) {
      console.error('Error cancelling booking:', err);
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading booking details...</span>
      </div>
    );
  }

  if (!booking) {
    return (
      <Card className="glass-card text-center py-16">
        <p className="text-slate-500 mb-4">Booking not found.</p>
        <Button onClick={() => navigate('/dashboard/bookings')}>
          <ArrowLeft className="h-4 w-4" />
          Back to Bookings
        </Button>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/dashboard/bookings')} className="px-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Booking Details</h1>
          <p className="text-slate-500 text-xs mt-0.5">Reference #{booking.id.slice(0, 8)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="glass-card lg:col-span-2 flex flex-col gap-6">
          <img
            src={booking.property?.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'}
            alt={booking.property?.title}
            className="w-full h-56 rounded-lg object-cover"
          />
          <div>
            <h2 className="text-xl font-bold text-slate-900">{booking.property?.title}</h2>
            <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
              <MapPin className="h-3.5 w-3.5" /> {booking.property?.address}
            </p>
            <p className="text-lg font-black text-blue-600 mt-2">
              ${booking.property?.price?.toLocaleString()}
            </p>
          </div>
          <Button variant="secondary" onClick={() => navigate(`/properties/${booking.propertyId}`)}>
            View Property
          </Button>
        </Card>

        <Card className="glass-card flex flex-col gap-5">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
            Visit Information
          </h3>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Date & Time</p>
              <p className="text-sm font-bold text-slate-900">
                {booking.date} at {booking.time}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Status</p>
            {getStatusBadge(booking.status)}
          </div>

          {booking.agent ? (
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
              <UserIcon className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Agent</p>
                <p className="text-sm font-bold text-slate-900">{booking.agent.name}</p>
                <p className="text-xs text-slate-500">{booking.agent.email}</p>
              </div>
            </div>
          ) : null}

          {(booking.status === 'PENDING' || booking.status === 'CONFIRMED') && (
            <Button variant="danger" isLoading={cancelling} onClick={handleCancel} className="mt-2">
              Cancel Visit
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
};

export default BookingDetails;
