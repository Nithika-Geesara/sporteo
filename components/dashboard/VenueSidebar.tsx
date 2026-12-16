'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CloseIcon, SporteoLogoIcon } from './icons';

export interface SidebarNavItem {
  label: string;
  href: string;
}

const VENUE_NAV_ITEMS: SidebarNavItem[] = [
  { label: 'Dashboard', href: '/dashboard/venue' },
  { label: 'Venue Profiles', href: '/dashboard/venue/profiles' },
  { label: 'Booking calendar', href: '/dashboard/venue/calendar' },
  { label: 'Maintenance', href: '/dashboard/venue/maintenance' },
  { label: 'Revenue & Payouts', href: '/dashboard/venue/revenue' },
  { label: 'Profile & Verification', href: '/dashboard/venue/profile' },
];

interface VenueSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function VenueSidebar({ mobileOpen = false, onCloseMobile }: VenueSidebarProps) {
  const pathname = usePathname();

  const renderSidebarContent = () => (
    <div className="relative flex h-full w-[220px] flex-col bg-[#111928] border-r border-[#1C2638] select-none">
      {/* Left emerald accent bar matching design */}
      <div className="absolute inset-y-0 left-0 w-[3.5px] bg-[#10B981]" />

      {/* Brand header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-8 pl-6">
        <Link href="/dashboard/venue" className="group block">
          <div className="flex items-center gap-2">
            <SporteoLogoIcon className="h-5 w-6 shrink-0" />
            <span className="text-[17px] font-bold tracking-wider text-[#2DD4BF] group-hover:text-[#34D399] transition-colors">
              SPORTEO
            </span>
          </div>
          <p className="mt-1 text-[9px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            SPORTS OPERATIONS
          </p>
        </Link>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 px-2.5 pl-3" aria-label="Venue Owner Navigation">
        {VENUE_NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/dashboard/venue'
              ? pathname === '/dashboard/venue' || pathname === '/'
              : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center rounded-lg px-3.5 py-2.5 text-[13px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#1B2538] text-[#2DD4BF]'
                  : 'text-slate-400 hover:bg-[#162032] hover:text-slate-200'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block lg:shrink-0">{renderSidebarContent()}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full">{renderSidebarContent()}</aside>
        </div>
      )}
    </>
  );
}
