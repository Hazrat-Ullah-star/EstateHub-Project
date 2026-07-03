import Link from 'next/link';
import { properties } from '../data/properties';

export default function SearchResults() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Search Results</p>
            <h1 className="text-3xl font-bold">Discover properties</h1>
            <p className="mt-2 text-slate-600">Filter and browse listings curated for modern buyers and renters.</p>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {properties.map((property) => (
            <article key={property.id} className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 h-52 overflow-hidden rounded-[1.5rem] bg-slate-100">
                <img src={property.images[0]} alt={property.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
                  <span>{property.purpose}</span>
                  <span>{property.type}</span>
                </div>
                <h2 className="text-xl font-semibold text-slate-900">{property.title}</h2>
                <p className="text-sm leading-6 text-slate-600">{property.address}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-slate-900">${property.price.toLocaleString()}</span>
                  <Link href={`/property/${property.id}`} className="text-blue-600 font-semibold hover:text-blue-700">View details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
