import Link from 'next/link';

export default function Settings() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Settings</p>
            <h1 className="text-3xl font-bold">Account preferences</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="space-y-6">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Notifications</h2>
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300" />
                <span className="text-sm text-slate-700">Email notifications for new properties</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300" />
                <span className="text-sm text-slate-700">SMS alerts for price changes</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                <span className="text-sm text-slate-700">Marketing emails</span>
              </label>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Privacy</h2>
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300" />
                <span className="text-sm text-slate-700">Make profile visible to agents</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                <span className="text-sm text-slate-700">Allow analytics tracking</span>
              </label>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Danger zone</h2>
            <button className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100">Delete account</button>
          </section>

          <div className="flex gap-3">
            <button className="rounded-3xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">Save preferences</button>
            <Link href="/" className="rounded-3xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
