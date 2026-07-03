import Link from 'next/link';

export default function MapDiscovery() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Map Discovery</p>
            <h1 className="text-3xl font-bold">Browse properties by location</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="h-[500px] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <div className="text-center">
                <p className="text-6xl mb-4">🗺️</p>
                <p className="text-slate-600">Interactive map would display here</p>
                <p className="text-sm text-slate-500 mt-2">Properties markers across the city</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm h-fit space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Search radius</label>
              <input type="range" min="1" max="50" className="w-full" />
              <p className="text-xs text-slate-500 mt-1">Within 5 km</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Price range</label>
              <div className="space-y-2">
                <input type="number" placeholder="Min" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
                <input type="number" placeholder="Max" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Property type</label>
              <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option>All types</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>House</option>
              </select>
            </div>

            <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
              Search on map
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
