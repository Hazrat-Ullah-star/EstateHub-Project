import Link from 'next/link';

export default function MyListings() {
  const listings = [
    { id: 1, title: 'Urban Penthouse', price: 3200, status: 'Published', views: 245 },
    { id: 2, title: 'Modern Family Home', price: 1250000, status: 'Draft', views: 0 },
    { id: 3, title: 'Downtown Condo', price: 850000, status: 'Published', views: 128 },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">My Listings</p>
            <h1 className="text-3xl font-bold">Manage your properties</h1>
          </div>
          <Link href="/create-listing" className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            Create listing
          </Link>
        </div>

        <div className="space-y-4">
          {listings.map((listing) => (
            <article key={listing.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-slate-900">{listing.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">${listing.price.toLocaleString()}</p>
                </div>

                <div className="flex flex-wrap gap-4 items-center">
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Views</p>
                    <p className="text-lg font-semibold text-slate-900">{listing.views}</p>
                  </div>

                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    listing.status === 'Published' ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'
                  }`}>
                    {listing.status}
                  </span>

                  <div className="flex gap-2">
                    <button className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200">Edit</button>
                    <button className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100">Delete</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
