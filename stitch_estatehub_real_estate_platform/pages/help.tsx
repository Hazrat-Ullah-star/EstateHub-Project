import Link from 'next/link';

export default function HelpCenter() {
  const faqs = [
    { q: 'How do I list a property?', a: 'Visit the Create Listing page, fill in your property details, and publish to EstateHub marketplace.' },
    { q: 'Can I edit my listing after publishing?', a: 'Yes, you can update your property details anytime from the dashboard.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, bank transfers, and digital wallets.' },
    { q: 'How are dispute handled?', a: 'Our support team mediates disputes within 48 hours of filing.' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Help Center</p>
            <h1 className="text-3xl font-bold">Frequently asked questions</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">Back to home</Link>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm mb-8">
          <input type="search" placeholder="Search help articles..." className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm cursor-pointer">
              <summary className="flex items-center justify-between font-semibold text-slate-900">
                {faq.q}
                <span className="transition group-open:rotate-180">▼</span>
              </summary>
              <p className="mt-4 text-sm text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Still need help?</h2>
          <p className="text-sm text-slate-600 mb-4">Contact our support team and we'll get back to you within 24 hours.</p>
          <button className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700">Contact support</button>
        </div>
      </div>
    </main>
  );
}
