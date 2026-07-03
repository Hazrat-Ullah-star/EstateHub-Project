import React from 'react';
import Link from 'next/link';
import { withAuth } from '../lib/withAuth';

function AdminDashboardOverview() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

  return (
    <main className="min-h-screen bg-slate-50 text-on-surface">
      <div className="flex flex-col md:flex-row">
        <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 z-50 bg-surface-container-low border-r border-outline-variant shadow-md p-sm gap-xs">
          <div className="mb-lg px-xs">
            <h1 className="font-headline-md text-headline-md font-black text-primary">EstateGov</h1>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Enterprise Suite</p>
          </div>

          <button className="w-full bg-primary-container text-on-primary-container hover:bg-primary-fixed-dim transition-colors py-xs rounded-xl font-label-md text-label-md font-bold mb-md flex items-center justify-center gap-xs shadow-sm">
            <span className="material-symbols-outlined">add</span>
            New Property
          </button>

          <nav className="flex-1 flex flex-col gap-xs">
            <a className="flex items-center gap-sm px-sm py-xs bg-primary-container text-on-primary-container rounded-xl font-label-md text-label-md font-bold cursor-pointer transition-all" href="#"> 
              <span className="material-symbols-outlined icon-fill">dashboard</span>
              Dashboard
            </a>
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">home_work</span>
              Listings
            </a>
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">group</span>
              Users
            </a>
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">description</span>
              Reports
            </a>
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">analytics</span>
              Analytics
            </a>
          </nav>

          <div className="mt-auto flex flex-col gap-xs border-t border-outline-variant pt-sm">
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">help</span>
              Support
            </a>
            <a className="flex items-center gap-sm px-sm py-xs text-on-surface-variant hover:bg-surface-variant/50 rounded-xl font-label-md text-label-md cursor-pointer transition-all" href="#">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </a>

            <div className="flex items-center gap-sm px-sm py-xs mt-sm">
              <img alt="Real Estate Logo" className="w-8 h-8 rounded-full object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBObA2J-cLTlx-reiOQ_-a_hhxo_dlOI9FaOmxoxNJUvFeOdRsAEXUJWABWkZXqAw21-akHymkqoxbuwU0U-zilmd-sjhznX240hVPgYFZs4wM4lHYuM4KUclxoZzgdKaBl2lXrYOCF4_n5DW-yOfyFU_nS9J0vyQdSqkXMc5ZjxhNnJDh4i29VgwEVxcJc7s6lHoLwfiybr03o5kQcg_HbY2cmT3n1uPKrKOmg8kwNf6gugBRPvbhAiMj8bGBQUPrQFpBI2inOYg0" />
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface">Admin User</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col md:ml-64 w-full max-w-max-width mx-auto">
          <header className="w-full sticky top-0 z-40 bg-surface/70 backdrop-blur-xl border-b border-white/50 shadow-sm flex justify-between items-center px-margin-mobile md:px-margin-desktop py-xs">
            <div className="flex items-center gap-md">
              <button className="md:hidden text-on-surface-variant p-1">
                <span className="material-symbols-outlined">menu</span>
              </button>
              <span className="font-headline-md text-headline-md font-bold text-primary">LuxeEstate Admin</span>
            </div>

            <div className="hidden md:flex flex-1 max-w-md mx-lg">
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
                <input className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-full py-1.5 pl-10 pr-4 font-body-md text-body-md text-on-surface transition-all placeholder:text-outline-variant" placeholder="Search users, listings..." type="text" />
              </div>
            </div>

            <div className="flex items-center gap-sm">
              <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 active:scale-95 p-1 relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 active:scale-95 p-1">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <button className="hidden md:block bg-primary-container text-on-primary-container px-sm py-1.5 rounded-xl font-label-md text-label-md hover:bg-primary-fixed-dim transition-colors shadow-sm ml-xs">
                Create Listing
              </button>
              <img alt="Admin profile avatar" className="w-8 h-8 rounded-full ml-xs md:ml-sm border border-outline-variant/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXqGicqKsUY_bXo-2CNgRmRJN_oEcp4vurUUo7J98JLQMjRN8u3b37jEJALvkz1fhhyOyYaNXCcGaeu52pHhaPVE7IMgQWN23b-NqHDhVOozuuOmKDi1Hec2-ta7mCmhMV-W2Fz4exvAzHaZGdR3J3q2_Zs7cM17o-EoZhbgWs9O20BD0Aazy8-tBlIHTBiyi1CkjFxCh0wXmSz-WFN9dbGMn5WRvdy_Tnp7IqiWhC3BXN1ydLqd-VZUs7WunQeayM6daA5Rg6DZQ" />
            </div>
          </header>

          <div className="p-margin-mobile md:p-md lg:p-lg flex flex-col gap-gutter">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-sm mb-sm">
              <div>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Platform Overview</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time metrics and system health monitoring.</p>
              </div>

              <div className="flex gap-xs">
                <button className="px-sm py-1 border border-outline-variant rounded-xl font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  Last 30 Days
                </button>
                <button className="px-sm py-1 border border-outline-variant rounded-xl font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  Export
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-sm md:gap-gutter">
              {/* KPI Cards */}
              <div className="glass-card rounded-xl p-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <span className="font-label-md text-label-md text-on-surface-variant">Total Users</span>
                  <div className="p-1 bg-surface-container rounded-lg text-primary">
                    <span className="material-symbols-outlined text-[20px]">group</span>
                  </div>
                </div>
                <div className="relative z-10">
                  <span className="font-headline-md text-headline-md text-on-surface">24,592</span>
                  <div className="flex items-center gap-1 mt-1 text-secondary">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    <span className="font-label-sm text-label-sm">12.5%</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-tertiary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <span className="font-label-md text-label-md text-on-surface-variant">Active Listings</span>
                  <div className="p-1 bg-surface-container rounded-lg text-tertiary">
                    <span className="material-symbols-outlined text-[20px]">real_estate_agent</span>
                  </div>
                </div>
                <div className="relative z-10">
                  <span className="font-headline-md text-headline-md text-on-surface">3,841</span>
                  <div className="flex items-center gap-1 mt-1 text-secondary">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    <span className="font-label-sm text-label-sm">4.2%</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-tertiary-container/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <span className="font-label-md text-label-md text-on-surface-variant">Pending Approvals</span>
                  <div className="p-1 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed">
                    <span className="material-symbols-outlined text-[20px]">pending_actions</span>
                  </div>
                </div>
                <div className="relative z-10">
                  <span className="font-headline-md text-headline-md text-on-surface">142</span>
                  <div className="flex items-center gap-1 mt-1 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]">horizontal_rule</span>
                    <span className="font-label-sm text-label-sm">0%</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-error/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <span className="font-label-md text-label-md text-on-surface-variant">Open Reports</span>
                  <div className="p-1 bg-error-container rounded-lg text-on-error-container">
                    <span className="material-symbols-outlined text-[20px]">report</span>
                  </div>
                </div>
                <div className="relative z-10">
                  <span className="font-headline-md text-headline-md text-on-surface">28</span>
                  <div className="flex items-center gap-1 mt-1 text-error">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    <span className="font-label-sm text-label-sm">8.1%</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-sm flex flex-col relative overflow-hidden group col-span-2 md:col-span-1 lg:col-span-1">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-secondary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <span className="font-label-md text-label-md text-on-surface-variant">Monthly Revenue</span>
                  <div className="p-1 bg-secondary-container rounded-lg text-on-secondary-container">
                    <span className="material-symbols-outlined text-[20px]">payments</span>
                  </div>
                </div>
                <div className="relative z-10">
                  <span className="font-headline-md text-headline-md text-on-surface">$1.2M</span>
                  <div className="flex items-center gap-1 mt-1 text-secondary">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    <span className="font-label-sm text-label-sm">18.3%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter mt-xs">
              <div className="glass-card rounded-xl p-md lg:col-span-2 flex flex-col min-h-[400px]">
                <div className="flex justify-between items-center mb-md">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface">Platform Activity</h3>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">User growth vs Listing submissions</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Users</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-tertiary-fixed-dim" />
                      <span className="font-label-sm text-label-sm text-on-surface-variant">Listings</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 relative flex items-end justify-between pt-lg pb-sm border-b border-outline-variant/30 px-xs">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="w-full border-t border-outline-variant/20 h-0" />
                    <div className="w-full border-t border-outline-variant/20 h-0" />
                    <div className="w-full border-t border-outline-variant/20 h-0" />
                    <div className="w-full border-t border-outline-variant/20 h-0" />
                  </div>

                  <div className="flex gap-1 w-full justify-around items-end relative z-10 h-[250px]">
                    {days.map((d, idx) => {
                      const userH = 40 + idx * 6;
                      const listH = 20 + idx * 4;
                      return (
                        <div key={d} className="flex flex-col justify-end items-center gap-1 w-[10%] group">
                          <div className={`chart-bar w-full max-w-[20px] bg-primary rounded-t-sm`} style={{ height: `${userH}%` }} />
                          <div className={`chart-bar w-full max-w-[20px] bg-tertiary-fixed-dim rounded-t-sm`} style={{ height: `${listH}%` }} />
                          <span className="font-label-sm text-label-sm text-on-surface-variant mt-2">{d}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-gutter lg:col-span-1">
                <div className="glass-card rounded-xl p-md">
                  <h3 className="font-headline-md text-[20px] leading-[28px] font-semibold text-on-surface mb-sm">System Health</h3>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between p-xs bg-surface-container-lowest rounded-lg border border-outline-variant/50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,108,73,0.5)]" />
                        <span className="font-label-md text-label-md text-on-surface">Main Server</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-secondary">99.9% Uptime</span>
                    </div>
                    <div className="flex items-center justify-between p-xs bg-surface-container-lowest rounded-lg border border-outline-variant/50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,108,73,0.5)]" />
                        <span className="font-label-md text-label-md text-on-surface">Database</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">12ms Ping</span>
                    </div>
                    <div className="flex items-center justify-between p-xs bg-surface-container-lowest rounded-lg border border-outline-variant/50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_rgba(148,55,0,0.5)]" />
                        <span className="font-label-md text-label-md text-on-surface">Image CDN</span>
                      </div>
                      <span className="font-label-sm text-label-sm text-tertiary">Degraded</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card rounded-xl p-md flex-1">
                  <h3 className="font-headline-md text-[20px] leading-[28px] font-semibold text-on-surface mb-sm">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-xs">
                    <button className="flex flex-col items-center justify-center gap-1 p-sm bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl border border-outline-variant/30 group">
                      <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">verified_user</span>
                      <span className="font-label-sm text-label-sm text-on-surface text-center">Verify<br/>Agents</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-1 p-sm bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl border border-outline-variant/30 group">
                      <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">fact_check</span>
                      <span className="font-label-sm text-label-sm text-on-surface text-center">Review<br/>Listings</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-1 p-sm bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl border border-outline-variant/30 group">
                      <span className="material-symbols-outlined text-error group-hover:scale-110 transition-transform">gavel</span>
                      <span className="font-label-sm text-label-sm text-on-surface text-center">Resolve<br/>Disputes</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-1 p-sm bg-surface-container hover:bg-surface-container-high transition-colors rounded-xl border border-outline-variant/30 group">
                      <span className="material-symbols-outlined text-on-surface-variant group-hover:scale-110 transition-transform">campaign</span>
                      <span className="font-label-sm text-label-sm text-on-surface text-center">Broadcast<br/>Message</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-md mt-xs">
              <div className="flex justify-between items-center mb-md border-b border-outline-variant/30 pb-xs">
                <h3 className="font-headline-md text-[20px] leading-[28px] font-semibold text-on-surface">Recent Events</h3>
                <button className="font-label-md text-label-md text-primary hover:text-primary-fixed-variant transition-colors">View All</button>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-sm p-xs hover:bg-surface-container-lowest/50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/30">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">person_add</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">New Agency Registration: <span className="font-bold">Elite Homes LLC</span></p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant truncate">Pending KYC verification documents.</p>
                  </div>
                  <span className="font-label-sm text-label-sm text-outline shrink-0">2m ago</span>
                </div>

                <div className="flex items-center gap-sm p-xs hover:bg-surface-container-lowest/50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/30">
                  <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">flag</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">Listing Flagged by User</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant truncate">"Luxury Penthouse - Downtown" flagged for inaccurate pricing.</p>
                  </div>
                  <span className="font-label-sm text-label-sm text-outline shrink-0">15m ago</span>
                </div>

                <div className="flex items-center gap-sm p-xs hover:bg-surface-container-lowest/50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/30">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">High-Value Transaction Completed</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant truncate">Property ID #8921 sold for $4.2M. Commission processed.</p>
                  </div>
                  <span className="font-label-sm text-label-sm text-outline shrink-0">1h ago</span>
                </div>
              </div>
            </div>
          </div>

          <footer className="w-full py-md border-t border-outline-variant/30 flex flex-col md:flex-row justify-center items-center gap-md mt-auto px-lg">
            <p className="font-label-sm text-label-sm text-on-surface-variant text-center">© 2024 LuxeEstate Enterprise. All rights reserved.</p>
            <div className="flex gap-md">
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
              <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">API Docs</a>
            </div>
          </footer>
        </main>
      </div>
    </main>
  );
}

export default withAuth(AdminDashboardOverview, ['ADMIN']);
