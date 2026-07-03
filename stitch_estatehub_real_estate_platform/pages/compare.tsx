import Link from 'next/link';
import { properties } from '../data/properties';

export default function PropertyComparison() {
  const selectedProperties = properties.slice(0, 2);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Compare</p>
            <h1 className="text-3xl font-bold">Side-by-side comparison</h1>
          </div>
          <Link href="/search-results" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to search</Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-slate-200 bg-slate-50 px-6 py-4 text-left text-sm font-semibold text-slate-900">Feature</th>
                {selectedProperties.map((prop) => (
                  <th key={prop.id} className="border border-slate-200 bg-white px-6 py-4 text-left">
                    <h3 className="font-semibold text-slate-900">{prop.title}</h3>
                    <p className="text-xs text-slate-500">{prop.address}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold">Price</td>
                {selectedProperties.map((prop) => (
                  <td key={prop.id} className="border border-slate-200 px-6 py-4 text-sm font-bold text-blue-600">
                    ${prop.price.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="border border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold">Type</td>
                {selectedProperties.map((prop) => (
                  <td key={prop.id} className="border border-slate-200 px-6 py-4 text-sm">
                    {prop.type}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="border border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold">Purpose</td>
                {selectedProperties.map((prop) => (
                  <td key={prop.id} className="border border-slate-200 px-6 py-4 text-sm">
                    {prop.purpose === 'SALE' ? 'For Sale' : 'For Rent'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="border border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold">Amenities</td>
                {selectedProperties.map((prop) => (
                  <td key={prop.id} className="border border-slate-200 px-6 py-4 text-sm">
                    <ul className="space-y-1">
                      {prop.amenities.map((am) => (
                        <li key={am}>✓ {am}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
