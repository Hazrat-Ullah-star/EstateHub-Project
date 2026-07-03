import Link from 'next/link';

export default function MarketInsights() {
  const insights = [
    { date: 'June 17, 2026', title: 'Summer Market Surge', summary: 'Luxury property sales up 25% across major cities.' },
    { date: 'June 15, 2026', title: 'Interest Rate Impact', summary: 'How recent rate adjustments affect your mortgage.' },
    { date: 'June 12, 2026', title: 'Best Neighborhoods 2026', summary: 'Top emerging areas for real estate investment.' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Market Insights</p>
            <h1 className="text-3xl font-bold">Real estate news & trends</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="space-y-4">
          {insights.map((insight, i) => (
            <article key={i} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition cursor-pointer">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-xs text-slate-500 mb-1">{insight.date}</p>
                  <h2 className="text-lg font-semibold text-slate-900">{insight.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">{insight.summary}</p>
                </div>
                <span className="text-2xl">📰</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
