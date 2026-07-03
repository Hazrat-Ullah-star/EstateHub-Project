import Link from 'next/link';

export default function Profile() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Profile</p>
            <h1 className="text-3xl font-bold">Your profile</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm h-fit">
            <div className="flex flex-col items-center gap-4">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
              <div className="text-center">
                <h2 className="text-xl font-semibold">John Doe</h2>
                <p className="text-sm text-slate-500">Real estate agent</p>
              </div>
              <div className="w-full border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-400 mb-2">VERIFICATION</p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Email verified
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Phone verified
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-6">Personal information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">First name</label>
                  <input type="text" defaultValue="John" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Last name</label>
                  <input type="text" defaultValue="Doe" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-6">Contact information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input type="email" defaultValue="john@example.com" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                  <input type="tel" defaultValue="+1 234 567 8900" className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="rounded-3xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">Save changes</button>
              <Link href="/" className="rounded-3xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
