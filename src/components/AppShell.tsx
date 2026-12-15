import { type ReactNode, useState } from 'react';
import { ChevronLeft, Menu, Search, X } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChatbotWidget } from '../modules/m4-search/components/ChatbotWidget';
import { NotificationBell } from '../modules/m4-search/components/NotificationBell';
import { useM4State } from '../modules/m4-search/context/M4StateContext';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard Home', to: '/coaches' },
  { label: 'Find Coaches', to: '/coaches' },
  { label: 'My Courses & Sessions', to: '/courses' },
  { label: 'Book Venues & Courts', to: '/venues' },
  { label: 'Sports Clubs & My Roster', to: '/clubs' },
  { label: 'Saved Coaches', to: '/saved-coaches' },
  { label: 'Payments & Loyalty', to: '/payments' },
  { label: 'My Profile & Verification', to: '/profile' },
];

const ROUTE_TITLES: Record<string, string> = {
  '/coaches': 'Discover Coach',
  '/saved-coaches': 'Saved Coaches',
  '/courses': 'My Courses & Sessions',
  '/venues': 'Book Venues & Courts',
  '/clubs': 'Sports Clubs & My Roster',
  '/payments': 'Payments & Loyalty',
  '/profile': 'My Profile & Verification',
};

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { globalSearchQuery, setGlobalSearchQuery, savedCoachIds } =
    useM4State();
  const location = useLocation();
  const navigate = useNavigate();

  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Discover Coach';

  return (
    <div className="relative flex min-h-screen bg-[#090d16] text-[#f3f7ff]">
      {/* Left 6px Emerald Accent Bar */}
      <div className="fixed inset-y-0 left-0 z-50 w-[6px] bg-[#10b981]" />

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-[6px] z-40 flex w-[264px] flex-col border-r border-[#263246]/50 bg-[#111827] px-5 py-6 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/coaches')}
            className="text-left text-[22px] font-bold tracking-tight text-[#10b981]"
          >
            ◈ SPORTEO
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1 text-[#96a4bb] hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-2" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isFindCoaches =
              item.label === 'Find Coaches' &&
              location.pathname === '/coaches';
            return (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => {
                  const active =
                    item.label === 'Dashboard Home'
                      ? false
                      : isActive || isFindCoaches;
                  return `flex items-center justify-between rounded-lg px-2 py-2.5 text-[13px] transition ${
                    active
                      ? 'bg-[#172234] font-bold text-[#10b981]'
                      : item.label === 'Dashboard Home'
                        ? 'font-bold text-[#10b981] hover:bg-[#172234]/60'
                        : 'font-normal text-[#96a4bb] hover:bg-[#172234]/60 hover:text-[#f3f7ff]'
                  }`;
                }}
              >
                <span>{item.label}</span>
                {item.label === 'Saved Coaches' && savedCoachIds.length > 0 && (
                  <span className="rounded-full bg-[#10b981]/15 px-2 py-0.5 text-[11px] font-bold text-[#10b981]">
                    {savedCoachIds.length}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl border border-[#263246] bg-[#090d16]/70 p-3">
          <p className="text-[11px] font-bold text-[#10b981]">
            Module 4 · WMSD Weerasingha
          </p>
          <p className="mt-0.5 text-[11px] text-[#96a4bb]">
            Discovery, Explainable Ranking, RAG AI &amp; Alerts
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col pl-[6px] lg:pl-0">
        <header className="sticky top-0 z-20 px-4 pt-4 sm:px-6">
          <div className="flex h-[60px] items-center justify-between gap-4 rounded-[13px] border border-[#263246] bg-[#111827] px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-1.5 text-[#96a4bb] hover:bg-[#172234] hover:text-white lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              {location.pathname !== '/coaches' && (
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                  className="inline-flex items-center justify-center rounded-lg p-1 text-[#10b981] hover:bg-[#172234]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <h1 className="truncate text-[18px] font-bold text-[#f3f7ff] sm:text-[21px]">
                {pageTitle}
              </h1>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#96a4bb]" />
                <input
                  type="text"
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Search resources, members, bookings..."
                  className="h-9 w-[220px] rounded-lg border border-[#263246] bg-[#090d16] pl-9 pr-3 text-[12px] text-[#f3f7ff] placeholder:text-[#96a4bb] focus:border-[#10b981] focus:outline-none lg:w-[300px]"
                />
              </div>

              <NotificationBell />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>

      <ChatbotWidget />
    </div>
  );
}
