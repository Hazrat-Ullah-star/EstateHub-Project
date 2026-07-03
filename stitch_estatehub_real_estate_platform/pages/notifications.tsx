import Link from 'next/link';

export default function Notifications() {
  const notifications = [
    { id: 1, type: 'booking', title: 'Tour scheduled', message: 'Your tour of the luxury villa is confirmed for June 22 at 2 PM', time: '2 hours ago', read: false },
    { id: 2, type: 'price', title: 'Price drop alert', message: 'The penthouse you saved is now $2,800/mo', time: '5 hours ago', read: false },
    { id: 3, type: 'message', title: 'New message from Sarah', message: 'Agent Sarah replied to your inquiry', time: '1 day ago', read: true },
    { id: 4, type: 'listing', title: 'Similar property found', message: 'A new villa matching your preferences was listed', time: '2 days ago', read: true },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Notifications</p>
            <h1 className="text-3xl font-bold">Your activity</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="space-y-3">
          {notifications.map((notif) => (
            <article
              key={notif.id}
              className={`rounded-[2rem] border p-6 transition ${
                notif.read
                  ? 'border-slate-200 bg-white'
                  : 'border-blue-200 bg-blue-50'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {notif.type === 'booking' && <span className="text-2xl">📅</span>}
                  {notif.type === 'price' && <span className="text-2xl">💰</span>}
                  {notif.type === 'message' && <span className="text-2xl">💬</span>}
                  {notif.type === 'listing' && <span className="text-2xl">🏠</span>}
                </div>

                <div className="flex-1">
                  <h3 className={`font-semibold ${notif.read ? 'text-slate-900' : 'text-blue-900'}`}>
                    {notif.title}
                  </h3>
                  <p className={`mt-1 text-sm ${notif.read ? 'text-slate-600' : 'text-blue-800'}`}>
                    {notif.message}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">{notif.time}</p>
                </div>

                {!notif.read && <div className="h-3 w-3 rounded-full bg-blue-600 mt-2" />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
