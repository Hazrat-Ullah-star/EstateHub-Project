import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const BookingCalendar: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());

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

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const bookingDates = new Set(
    bookings.map((b) => {
      const d = new Date(b.date);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );

  const getBookingsForDay = (day: number) =>
    bookings.filter((b) => {
      const d = new Date(b.date);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });

  const monthLabel = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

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
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Booking Calendar</h1>
            <p className="text-slate-500 text-xs mt-0.5">{bookings.length} scheduled visits.</p>
          </div>
        </div>
        <Button onClick={() => navigate('/search')}>Schedule Visit</Button>
      </div>

      <Card className="glass-card">
        <div className="flex items-center justify-between mb-6">
          <Button variant="secondary" onClick={() => setCurrentMonth(new Date(year, month - 1))} className="px-2">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h3 className="font-bold text-slate-900">{monthLabel}</h3>
          <Button variant="secondary" onClick={() => setCurrentMonth(new Date(year, month + 1))} className="px-2">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-2">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const key = `${year}-${month}-${day}`;
            const hasBooking = bookingDates.has(key);
            const dayBookings = getBookingsForDay(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => dayBookings[0] && navigate(`/dashboard/bookings/${dayBookings[0].id}`)}
                className={`aspect-square rounded-lg text-sm flex flex-col items-center justify-center transition ${
                  hasBooking
                    ? 'bg-blue-100 text-blue-700 font-bold hover:bg-blue-200'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                {day}
                {hasBooking && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Upcoming Visits</h3>
        {bookings.length === 0 ? (
          <p className="text-slate-500 text-sm">No visits scheduled.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.slice(0, 5).map((bk) => (
              <div
                key={bk.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100"
                onClick={() => navigate(`/dashboard/bookings/${bk.id}`)}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{bk.property?.title}</p>
                  <p className="text-xs text-slate-500">{bk.date} at {bk.time}</p>
                </div>
                <Badge variant={bk.status === 'CONFIRMED' ? 'success' : 'warning'}>{bk.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default BookingCalendar;
