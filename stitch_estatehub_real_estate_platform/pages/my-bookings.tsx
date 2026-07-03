import Link from 'next/link';

export default function Bookings() {
  const bookings = [
    { id: 1, property: 'Glassfront Luxury Villa', date: 'June 22, 2026', time: '2:00 PM', status: 'Confirmed' },
    { id: 2, property: 'Urban Penthouse Retreat', date: 'June 25, 2026', time: '10:00 AM', status: 'Pending' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">My Bookings</p>
            <h1 className="text-3xl font-bold">Scheduled tours & visits</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="space-y-4">
          {bookings.map((booking) => (
            <article key={booking.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{booking.property}</h2>
                  <p className="mt-2 text-sm text-slate-600">{booking.date} at {booking.time}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${booking.status === 'Confirmed' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                    {booking.status}
                  </span>
                  <button className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">Reschedule</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
