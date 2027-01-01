import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, LogOut, Menu, RotateCcw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import coachAvatar from '../assets/coach-avatar.png';
import { useM2 } from '../context/useM2';

interface CoachNavbarProps {
  onOpenMobile: () => void;
}

function getHeaderMeta(pathname: string): {
  title: string;
  showSearch: boolean;
  showAvatar: boolean;
  backTo?: string;
} {
  if (pathname.startsWith('/coaching/availability')) {
    return { title: 'Availability', showSearch: true, showAvatar: false };
  }
  if (pathname.startsWith('/coaching/courses')) {
    return { title: 'Group Courses', showSearch: true, showAvatar: false };
  }
  if (pathname.startsWith('/coaching/sessions')) {
    return { title: '1-1 Sessions', showSearch: true, showAvatar: false };
  }
  if (pathname.startsWith('/coaching/attendance')) {
    return { title: 'Attendance & Reviews', showSearch: true, showAvatar: false };
  }
  if (pathname.startsWith('/coaching/invites')) {
    return { title: 'Club Recruitment Invites', showSearch: true, showAvatar: false };
  }
  if (pathname.startsWith('/coaching/earnings')) {
    return { title: 'Earnings & Payouts', showSearch: true, showAvatar: true };
  }
  if (pathname.startsWith('/coaching/verification')) {
    return {
      title: 'Verification Center',
      showSearch: false,
      showAvatar: false,
      backTo: '/coaching/profile',
    };
  }
  if (pathname.startsWith('/coaching/profile')) {
    return { title: 'Coach Profile', showSearch: false, showAvatar: false };
  }
  return { title: 'Coach Dashboard', showSearch: true, showAvatar: true };
}

export function CoachNavbar({ onOpenMobile }: CoachNavbarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, resetAllDemoData } = useM2();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const meta = getHeaderMeta(pathname);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="relative z-20 flex h-[60px] items-center justify-between gap-4 rounded-[13px] border border-[#263246] bg-[#111827] px-4 sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="rounded-lg p-1.5 text-[#96a4bb] hover:bg-[#172234] hover:text-white lg:hidden"
        >
          <Menu size={20} />
        </button>

        {meta.backTo && (
          <button
            type="button"
            onClick={() => navigate(meta.backTo!)}
            aria-label="Go back"
            className="-ml-1.5 flex h-8 w-8 items-center justify-center rounded-lg text-[#06b6d4] transition-colors hover:bg-[#172234]"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <h1 className="truncate text-[18px] font-bold text-[#f3f7ff] sm:text-[21px]">
          {meta.title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {meta.showSearch && (
          <div className="hidden sm:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search resources, members, bookings"
              placeholder="Search resources, members, bookings..."
              className="h-[33px] w-[220px] rounded-[13px] border border-[#292929] bg-[#090d16] px-4 text-[12px] text-[#f3f7ff] placeholder-[#96a4bb] outline-none transition-colors focus:border-[#10b981] md:w-[262px]"
            />
          </div>
        )}

        {meta.showAvatar && (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Open coach profile menu"
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#10b981]"
            >
              <img
                src={coachAvatar}
                alt="Coach avatar"
                className="h-[31px] w-[31px] rounded-full object-cover"
              />
              <span className="absolute right-0 top-0 h-[9px] w-[9px] rounded-full border border-[#111827] bg-[#10b981]" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-[44px] z-30 flex min-w-[132px] flex-col gap-1 rounded-[9px] border border-[#10b981] bg-[#131c2b] p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate('/');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-[6px] px-3 py-1.5 text-[12px] text-white transition-colors hover:bg-[#172234]"
                >
                  <LogOut size={13} />
                  <span>Logout</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    resetAllDemoData();
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-[6px] px-3 py-1 text-[11px] text-[#96a4bb] transition-colors hover:bg-[#172234] hover:text-white"
                >
                  <RotateCcw size={11} />
                  <span>Reset demo</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
