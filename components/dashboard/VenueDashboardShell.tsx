'use client';

import React, { useState } from 'react';
import { MenuIcon } from './icons';
import { VenueSidebar } from './VenueSidebar';

interface VenueDashboardShellProps {
  children: React.ReactNode;
}

export function VenueDashboardShell({ children }: VenueDashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-slate-100">
      <VenueSidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top utility row matching screenshot top-right status square + mobile menu toggle */}
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 pt-4 sm:px-8 lg:justify-end">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-lg border border-[#1E293B] bg-[#121A2B] p-2 text-slate-300 hover:bg-[#1A253B] lg:hidden"
            aria-label="Open navigation menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            title="Owner account online"
            aria-label="Owner status"
            className="relative flex h-7 w-7 items-center justify-center rounded-md bg-[#CBD5E1] shadow-sm transition hover:brightness-95"
          >
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B0F19] bg-[#10B981]" />
          </button>
        </div>

        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-3 pb-10 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
