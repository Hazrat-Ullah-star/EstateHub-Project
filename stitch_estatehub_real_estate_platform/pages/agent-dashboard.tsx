import Link from 'next/link';
import { withAuth } from '../lib/withAuth';

function AgentDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Agent Dashboard</p>
            <h1 className="text-3xl font-bold">Your sales performance</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { label: 'Total sales', value: '$2.4M', trend: '+12% this month' },
            { label: 'Active listings', value: '8', trend: '2 new this week' },
            { label: 'Closed deals', value: '12', trend: 'YTD performance' },
            { label: 'Avg commission', value: '$15K', trend: 'Per transaction' },
          ].map((stat, i) => (
            <div key={i} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-2 text-xs text-slate-500">{stat.trend}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Recent inquiries</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-3">
                  <p className="text-sm font-semibold">Client inquiry #{i}</p>
                  <p className="text-xs text-slate-500">Interested in luxury villas</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Upcoming tours</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-3">
                  <p className="text-sm font-semibold">Tour #{i}</p>
                  <p className="text-xs text-slate-500">Tomorrow at 2:00 PM</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default withAuth(AgentDashboard, ['ADMIN', 'AGENT']);
