import Link from 'next/link';
import { useRouter } from 'next/router';

export function Header() {
  const router = useRouter();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/search-results', label: 'Search' },
    { href: '/map', label: 'Map' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/messages', label: 'Messages' },
  ];

  const moreLinks = [
    { href: '/my-listings', label: 'My Listings' },
    { href: '/my-bookings', label: 'My Bookings' },
    { href: '/wishlist', label: 'Wishlist' },
    { href: '/compare', label: 'Compare' },
    { href: '/market-insights', label: 'Market Insights' },
    { href: '/mortgage-calculator', label: 'Mortgage Calculator' },
    { href: '/agent-dashboard', label: 'Agent Dashboard' },
    { href: '/admin-dashboard', label: 'Admin Dashboard' },
    { href: '/audit-logs-security', label: 'Audit Logs' },
    { href: '/booking-calendar', label: 'Booking Calendar' },
    { href: '/business-intelligence-analytics', label: 'BI & Analytics' },
    { href: '/deal-history-portfolio', label: 'Deal History' },
    { href: '/developer-console-api-management', label: 'Developer Console' },
    { href: '/document-upload', label: 'Document Upload' },
    { href: '/empty-states', label: 'Empty States' },
    { href: '/error-handling-feedback', label: 'Error Feedback' },
    { href: '/explore-categories', label: 'Explore Categories' },
    { href: '/forgot-password', label: 'Forgot Password' },
    { href: '/global-executive-summary', label: 'Executive Summary' },
    { href: '/infrastructure-global-health', label: 'Infrastructure Health' },
    { href: '/lead-management-dashboard', label: 'Lead Management' },
    { href: '/listing-approval-queue', label: 'Listing Approval' },
    { href: '/monetization-revenue', label: 'Monetization' },
    { href: '/news-management-cms', label: 'News CMS' },
    { href: '/offers-leads', label: 'Offers & Leads' },
    { href: '/owner-dashboard', label: 'Owner Dashboard' },
    { href: '/platform-analytics', label: 'Platform Analytics' },
    { href: '/platform-health-infrastructure', label: 'Platform Health' },
    { href: '/pricing-intelligence-analytics', label: 'Pricing Intelligence' },
    { href: '/property-offer-negotiation', label: 'Offer Negotiation' },
    { href: '/reports-fraud-management', label: 'Reports & Fraud' },
    { href: '/schedule-visit', label: 'Schedule Visit' },
    { href: '/secure-deal-closure', label: 'Secure Deal' },
    { href: '/secure-documents', label: 'Secure Documents' },
    { href: '/security-kyc-center', label: 'KYC Center' },
    { href: '/system-feedback-ui-kit', label: 'Feedback UI Kit' },
    { href: '/system-logs-observability', label: 'Logs & Observability' },
    { href: '/user-management', label: 'User Management' },
    { href: '/user-onboarding', label: 'User Onboarding' },
    { href: '/verification-trust', label: 'Verification & Trust' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-600">Estate</span>
          <span className="text-2xl font-bold text-slate-900">Hub</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                router.pathname === link.href
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="relative group">
              <button className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100">
                More ▼
              </button>
              <div className="absolute right-0 mt-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition z-50">
                {moreLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 first:rounded-t-lg last:rounded-b-lg">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/profile" className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">
            Profile
          </Link>
          <Link href="/settings" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Settings
          </Link>
        </div>
      </div>
    </header>
  );
}
