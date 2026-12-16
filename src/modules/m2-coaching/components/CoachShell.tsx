import { type ReactNode, useState } from 'react';
import { ChevronLeft, LogOut, Menu, Search, Sparkles, X } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useM2State } from '../context/useM2State';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard/coach' },
  { label: 'Availability', to: '/dashboard/coach/availability' },
  { label: 'Group Courses', to: '/dashboard/coach/courses' },
  { label: '1-on-1 Sessions', to: '/dashboard/coach/sessions' },
  { label: 'Attendance & Reviews', to: '/dashboard/coach/attendance' },
  { label: 'Club Recruitment Invites', to: '/dashboard/coach/invites' },
  { label: 'Earnings & Payouts', to: '/dashboard/coach/earnings' },
  { label: 'My Profile', to: '/dashboard/coach/profile' },
];

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard/coach': 'Coach Dashboard',
  '/dashboard/coach/availability': 'Availability',
  '/dashboard/coach/courses': 'Group Courses',
  '/dashboard/coach/courses/new': 'Group Courses',
  '/dashboard/coach/sessions': '1-1 Sessions',
  '/dashboard/coach/attendance': 'Attendance & Reviews',
  '/dashboard/coach/invites': 'Club Recruitment Invites',
  '/dashboard/coach/earnings': 'Earnings & Payouts',
  '/dashboard/coach/profile': 'Coach Profile',
  '/dashboard/coach/verification': 'Verification Center',
};

export function CoachShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [signedOutToast, setSignedOutToast] = useState(false);
  const { globalSearchQuery, setGlobalSearchQuery, invites, profile, resetDemoData } =
    useM2State();
  const location = useLocation();
  const navigate = useNavigate();

  const pendingInvites = invites.filter((i) => i.status === 'PENDING').length;
  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Coach Dashboard';
  const showBackArrow =
    location.pathname === '/dashboard/coach/verification' ||
    location.pathname === '/dashboard/coach/courses/new';
  const isVerificationPage =
    location.pathname === '/dashboard/coach/verification';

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

      {/* Left Navigation Sidebar */}
      <aside
        className={`fixed inset-y-0 left-[6px] z-40 flex w-[264px] shrink-0 flex-col border-r border-[#263246]/50 bg-[#111827] px-4 py-7 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-10 flex items-center justify-between px-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard/coach')}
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

        <nav className="flex-1 space-y-2" aria-label="Coach navigation">
          {NAV_ITEMS.map((item) => {
            const isProfileGroup =
              item.to === '/dashboard/coach/profile' &&
              (location.pathname === '/dashboard/coach/profile' ||
                location.pathname === '/dashboard/coach/verification');
            const isCoursesGroup =
              item.to === '/dashboard/coach/courses' &&
              location.pathname.startsWith('/dashboard/coach/courses');

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard/coach'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => {
                  const active = isActive || isProfileGroup || isCoursesGroup;
                  return `flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[12px] transition ${
                    active
                      ? 'bg-[#172234] font-bold text-[#10b981]'
                      : 'font-normal text-[#96a4bb] hover:bg-[#172234]/60 hover:text-[#f3f7ff]'
                  }`;
                }}
              >
                <span>{item.label}</span>
                {item.to === '/dashboard/coach/invites' &&
                  pendingInvites > 0 && (
                    <span className="rounded-full border border-[#f59e0b]/50 bg-[#172234] px-1.5 py-0.5 text-[10px] font-bold text-[#f59e0b]">
                      {pendingInvites}
                    </span>
                  )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl border border-[#263246] bg-[#090d16]/70 p-3">
          <p className="text-[11px] font-bold text-[#10b981]">
            Module 2 · JBAN Lakvindu
          </p>
          <p className="mt-0.5 text-[11px] text-[#96a4bb]">
            Coaching Services, Courses &amp; Scheduling
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="mt-2 text-[10px] font-medium text-[#96a4bb] underline hover:text-[#10b981]"
          >
            Reset demo data
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col pl-[6px] lg:pl-0">
        <header className="sticky top-0 z-20 px-4 pt-4 sm:px-7">
          <div className="relative flex h-[60px] items-center justify-between gap-4 rounded-[13px] border border-[#263246] bg-[#111827] px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-1.5 text-[#96a4bb] hover:bg-[#172234] hover:text-white lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              {showBackArrow && (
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

            {!isVerificationPage && (
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative hidden md:block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#96a4bb]" />
                  <input
                    type="text"
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                    placeholder="Search resources, members, bookings..."
                    className="h-[33px] w-[220px] rounded-[13px] border border-[#292929] bg-[#090d16] pl-9 pr-3 text-[12px] text-[#f3f7ff] placeholder:text-[#96a4bb] focus:border-[#10b981] focus:outline-none lg:w-[262px]"
                  />
                </div>

                {/* Top-right Coach Avatar & Logout Popover */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileMenuOpen((v) => !v)}
                    className="relative flex h-[31px] w-[31px] items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                    aria-label="Coach account menu"
                  >
                    <img
                      src="/assets/m2/coach-avatar-top.png"
                      alt={profile.displayName}
                      className="h-[31px] w-[31px] rounded-full object-cover"
                    />
                    <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-[#111827] bg-[#10b981]" />
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 top-10 z-50 w-[132px] rounded-[7px] border border-[#10b981] bg-[#131c2b] p-1.5 shadow-xl">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          navigate('/dashboard/coach/profile');
                        }}
                        className="mb-1 block w-full rounded px-2 py-1 text-left text-[11px] text-[#96a4bb] hover:bg-[#172234] hover:text-[#f3f7ff]"
                      >
                        {profile.displayName}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          setSignedOutToast(true);
                          setTimeout(() => setSignedOutToast(false), 2600);
                        }}
                        className="flex w-full items-center justify-center gap-1.5 rounded bg-[#172234] px-2 py-1 text-[12px] font-medium text-white hover:bg-[#263246]"
                      >
                        <LogOut className="h-3.5 w-3.5 text-[#10b981]" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {signedOutToast && (
          <div className="mx-4 mt-3 rounded-lg border border-[#10b981]/50 bg-[#172234] px-4 py-2 text-[12px] text-[#f3f7ff] sm:mx-7">
            Cognito session sign-out triggered (connects to Module 1 Auth in Sprint integration).
          </div>
        )}

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-7">
          {children}
        </main>
      </div>

      {/* Bottom-right AI Assist Badge matching Figma */}
      <button
        type="button"
        onClick={() => setAiModalOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-[8px] border border-[#06b6d4] bg-[#172234] px-3 py-1.5 text-[11px] font-bold text-[#06b6d4] shadow-lg transition hover:bg-[#1f2d42]"
        title="Sporteo AI Assistant"
      >
        <span>AI</span>
        <Sparkles className="h-3.5 w-3.5" />
      </button>

      {aiModalOpen && (
        <div className="fixed bottom-16 right-5 z-40 w-[300px] rounded-xl border border-[#263246] bg-[#111827] p-4 shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#06b6d4]">
              Sporteo Coaching Assistant
            </span>
            <button
              type="button"
              onClick={() => setAiModalOpen(false)}
              className="text-[#96a4bb] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-[12px] leading-relaxed text-[#96a4bb]">
            Connected to Module 4 RAG Assistant during Sprint Integration. Quick
            tips: keep your weekly slots updated and resolve pending reschedules
            before enrolling new group batches.
          </p>
        </div>
      )}
    </div>
  );
}
