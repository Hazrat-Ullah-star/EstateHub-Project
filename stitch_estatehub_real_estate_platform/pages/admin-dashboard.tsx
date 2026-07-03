import Link from 'next/link';

import { withAuth } from '../lib/withAuth';

function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Admin Dashboard</p>
            <h1 className="text-3xl font-bold">Platform operations</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { label: 'Total users', value: '12,450', change: '+8.2%' },
            { label: 'Active listings', value: '3,821', change: '+15.1%' },
            { label: 'Transactions', value: '$48.2M', change: '+22.5%' },
            { label: 'Support tickets', value: '142', change: '-5.3%' },
          ].map((stat, i) => (
            <div key={i} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className={`mt-2 text-xs ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">User management</h2>
            <div className="space-y-2">
              <button className="w-full text-left rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
                <p className="font-semibold text-sm">View all users</p>
                <p className="text-xs text-slate-500">Manage accounts and roles</p>
              </button>
              <button className="w-full text-left rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
                <p className="font-semibold text-sm">Pending verification</p>
                <p className="text-xs text-slate-500">12 users awaiting verification</p>
              </button>
              <button className="w-full text-left rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
                <p className="font-semibold text-sm">Dispute reports</p>
                <p className="text-xs text-slate-500">3 active disputes</p>
              </button>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">System</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Server status</span>
                <span className="h-2 w-2 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Database uptime</span>
                <span className="text-sm font-semibold">99.98%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">API response time</span>
                <span className="text-sm font-semibold">145ms</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default withAuth(AdminDashboard, ['ADMIN']);
