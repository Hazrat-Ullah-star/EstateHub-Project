import Link from 'next/link';
import { properties } from '../data/properties';

export default function Home() {
  const pages = [
    { href: '/search-results', title: 'Search Results', desc: 'Browse listings with filters and compare properties.' },
    { href: `/property/${properties[0].id}`, title: 'Property Detail', desc: 'Full property information with images and amenities.' },
    { href: '/dashboard', title: 'Dashboard', desc: 'User analytics and key estate metrics.' },
    { href: '/my-bookings', title: 'My Bookings', desc: 'Schedule and manage property tours.' },
    { href: '/booking-details', title: 'Booking Details', desc: 'View full tour information and agent contact.' },
    { href: '/wishlist', title: 'Wishlist', desc: 'Save and organize favorite properties.' },
    { href: '/create-listing', title: 'Create Listing', desc: 'Add new property to the marketplace.' },
    { href: '/my-listings', title: 'My Listings', desc: 'Manage and track your published properties.' },
    { href: '/profile', title: 'Profile', desc: 'Edit profile and personal information.' },
    { href: '/settings', title: 'Settings', desc: 'Manage preferences and privacy settings.' },
    { href: '/messages', title: 'Messages', desc: 'Chat with agents and discuss properties.' },
    { href: '/compare', title: 'Compare', desc: 'Side-by-side property comparison tool.' },
    { href: '/map', title: 'Map Discovery', desc: 'Browse properties by location on interactive map.' },
    { href: '/market-insights', title: 'Market Insights', desc: 'Real estate news, trends, and analytics.' },
    { href: '/mortgage-calculator', title: 'Mortgage Calculator', desc: 'Calculate loan payments and affordability.' },
    { href: '/notifications', title: 'Notifications', desc: 'View all alerts and activity updates.' },
    { href: '/agent-dashboard', title: 'Agent Dashboard', desc: 'Track sales, tours, and inquiries.' },
    { href: '/admin-dashboard', title: 'Admin Dashboard', desc: 'Platform operations and user management.' },
    { href: '/help', title: 'Help Center', desc: 'FAQs and support documentation.' },
    { href: '/login', title: 'Login', desc: 'Sign in to your EstateHub account.' },
    { href: '/register', title: 'Register', desc: 'Create a new EstateHub account.' },
    { href: '/verify', title: 'Verification', desc: 'Verify your email with OTP code.' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600">EstateHub Stitch Preview</p>
          <h1 className="text-4xl font-bold">Complete Real Estate Platform</h1>
          <p className="max-w-2xl text-slate-600">22 fully-connected Next.js pages building a complete real estate marketplace with buyers, sellers, agents, and admin functionality.</p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page, i) => (
            <Link key={i} href={page.href} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-xl font-semibold text-slate-900">{page.title}</h2>
              <p className="mt-3 text-sm text-slate-500">{page.desc}</p>
            </Link>
          ))}
        </section>

        <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Quick start</h2>
          <p className="text-slate-600 mb-6">Run the application locally:</p>
          <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg text-sm overflow-x-auto">
{`npm install
npm run dev

# Open http://localhost:3000`}
          </pre>
        </section>
      </div>
    </main>
  );
}
