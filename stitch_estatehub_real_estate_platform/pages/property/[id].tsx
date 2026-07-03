import { useRouter } from 'next/router';
import Link from 'next/link';
import { properties } from '../../data/properties';

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query as { id?: string };
  const property = properties.find((item) => item.id === id);

  if (!property) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm text-slate-500">Property not found.</p>
          <Link href="/search-results" className="mt-4 inline-block text-blue-600 hover:text-blue-700">Back to search</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Property Details</p>
            <h1 className="text-3xl font-bold">{property.title}</h1>
            <p className="text-slate-600">{property.address}</p>
          </div>
          <Link href="/search-results" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to search</Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <section className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-[420px] overflow-hidden rounded-[1.75rem] bg-slate-100">
              <img src={property.images[0]} alt={property.title} className="h-full w-full object-cover" />
            </div>
            <div className="space-y-4">
              <p className="text-slate-500">{property.description}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Type</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{property.type}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Purpose</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{property.purpose}</p>
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Price</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">${property.price.toLocaleString()}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <h2 className="text-base font-semibold text-slate-900">Amenities</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {property.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-3">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/search-results" className="block rounded-3xl bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700">Schedule a tour</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
