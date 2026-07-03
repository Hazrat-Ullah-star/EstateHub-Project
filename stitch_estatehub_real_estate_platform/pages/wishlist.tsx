import Link from 'next/link';
import { properties } from '../data/properties';

export default function Wishlist() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Wishlist</p>
            <h1 className="text-3xl font-bold">Your saved properties</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article key={property.id} className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 h-48 overflow-hidden rounded-[1.5rem] bg-slate-100">
                <img src={property.images[0]} alt={property.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-slate-900">{property.title}</h2>
                <p className="text-sm text-slate-600">{property.address}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">${property.price.toLocaleString()}</span>
                  <button className="text-2xl text-red-500">♥</button>
                </div>
                <Link href={`/property/${property.id}`} className="inline-block text-sm font-semibold text-blue-600 hover:text-blue-700">View details</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
