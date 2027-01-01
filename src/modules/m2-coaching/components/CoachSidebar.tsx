import { Link, NavLink, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  matchPrefixes?: string[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/coaching/dashboard' },
  { label: 'Availability', path: '/coaching/availability' },
  {
    label: 'Group Courses',
    path: '/coaching/courses',
    matchPrefixes: ['/coaching/courses'],
  },
  { label: '1-on-1 Sessions', path: '/coaching/sessions' },
  { label: 'Attendance & Reviews', path: '/coaching/attendance' },
  { label: 'Club Recruitment Invites', path: '/coaching/invites' },
  { label: 'Earnings & Payouts', path: '/coaching/earnings' },
  {
    label: 'My Profile',
    path: '/coaching/profile',
    matchPrefixes: ['/coaching/profile', '/coaching/verification'],
  },
];

interface CoachSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function CoachSidebar({ mobileOpen, onCloseMobile }: CoachSidebarProps) {
  const location = useLocation();

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[276px] shrink-0 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* 6px emerald accent bar flush left (matches Figma) */}
        <div className="h-full w-[6px] shrink-0 bg-[#10b981]" />

        <div className="flex h-full w-[270px] flex-col bg-[#111827] px-4 py-6">
          <div className="mb-10 flex items-center justify-between px-2">
            <Link
              to="/"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 text-[22px] font-extrabold tracking-wide text-[#10b981]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M12 2L22 12L12 22L2 12L12 2Z"
                  stroke="#10b981"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M12 7.5L16.5 12L12 16.5L7.5 12L12 7.5Z" fill="#10b981" />
              </svg>
              <span>SPORTEO</span>
            </Link>

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-[#96a4bb] hover:bg-[#172234] hover:text-white lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col gap-2" aria-label="Coach Portal Navigation">
            {navItems.map((item) => {
              const isCustomActive = item.matchPrefixes
                ? item.matchPrefixes.some((p) => location.pathname.startsWith(p))
                : false;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) => {
                    const active = isActive || isCustomActive;
                    return `flex h-[42px] items-center rounded-[10px] px-3.5 text-[12px] transition-colors ${
                      active
                        ? 'bg-[#172234] font-bold text-[#10b981]'
                        : 'font-normal text-[#96a4bb] hover:bg-[#172234]/60 hover:text-[#f3f7ff]'
                    }`;
                  }}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
