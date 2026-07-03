export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-20">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-bold text-lg text-slate-900">EstateHub</h3>
            <p className="mt-2 text-sm text-slate-600">Modern real estate platform connecting buyers, sellers, and agents.</p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Browse</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="/search-results" className="hover:text-blue-600">Search listings</a></li>
              <li><a href="/map" className="hover:text-blue-600">Map discovery</a></li>
              <li><a href="/market-insights" className="hover:text-blue-600">Market insights</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="/login" className="hover:text-blue-600">Sign in</a></li>
              <li><a href="/register" className="hover:text-blue-600">Register</a></li>
              <li><a href="/profile" className="hover:text-blue-600">My profile</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="/help" className="hover:text-blue-600">Help center</a></li>
              <li><a href="/notifications" className="hover:text-blue-600">Notifications</a></li>
              <li><a href="/settings" className="hover:text-blue-600">Settings</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8 text-center">
          <p className="text-sm text-slate-600">© 2026 EstateHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
