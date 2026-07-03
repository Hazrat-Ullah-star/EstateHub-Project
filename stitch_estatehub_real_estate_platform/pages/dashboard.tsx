import Link from 'next/link';
import { properties } from '../data/properties';

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Dashboard</p>
            <h1 className="text-3xl font-bold">Your estate operations</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Active listings</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{properties.length}</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Latest inquiry</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">{properties[0].title}</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Revenue outlook</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">$1.2M</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Recommended for review</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">Top property matches</h2>
            </div>
            <Link href="/search-results" className="text-sm font-semibold text-blue-600 hover:text-blue-700">View all</Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {properties.slice(0, 2).map((property) => (
              <article key={property.id} className="rounded-[1.5rem] border border-slate-200 p-5">
                <p className="text-sm text-slate-500">{property.type}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{property.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{property.address}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">${property.price.toLocaleString()}</span>
                  <Link href={`/property/${property.id}`} className="text-blue-600 font-semibold hover:text-blue-700">Details</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
