import Link from 'next/link';

export default function BookingDetails() {
  const booking = {
    id: 'BK-001',
    property: 'Luxury Glass Villa',
    address: 'Beverly Hills, CA',
    date: 'June 22, 2026',
    time: '2:00 PM',
    duration: '1 hour',
    status: 'Confirmed',
    agent: 'Sarah Johnson',
    phone: '+1 (555) 123-4567',
    notes: 'Please arrive 5 minutes early.',
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Booking Details</p>
            <h1 className="text-3xl font-bold">{booking.property}</h1>
          </div>
          <Link href="/my-bookings" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to bookings</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Tour details</h2>
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">Date & Time</p>
                <p className="font-semibold text-slate-900">{booking.date} at {booking.time}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">Duration</p>
                <p className="font-semibold text-slate-900">{booking.duration}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">Status</p>
                <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
                  {booking.status}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Agent information</h2>
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">Agent name</p>
                <p className="font-semibold text-slate-900">{booking.agent}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">Contact</p>
                <p className="font-semibold text-slate-900">{booking.phone}</p>
              </div>
              <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                Contact agent
              </button>
            </div>
          </section>
        </div>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Special notes</h2>
          <p className="text-sm text-slate-600">{booking.notes}</p>
        </section>

        <div className="flex gap-3">
          <button className="flex-1 rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200">
            Reschedule
          </button>
          <button className="flex-1 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100">
            Cancel booking
          </button>
        </div>
      </div>
    </main>
  );
}
