'use client';

import React, { createContext, useContext, useState } from 'react';
import { MenuIcon } from './icons';
import { VenueSidebar, type SidebarSection } from './VenueSidebar';

interface VenueNavContextValue {
  activeSection: SidebarSection;
  setActiveSection: (section: SidebarSection) => void;
}

const VenueNavContext = createContext<VenueNavContextValue | null>(null);

export function useVenueNav(): VenueNavContextValue {
  const ctx = useContext(VenueNavContext);
  if (!ctx) {
    throw new Error('useVenueNav must be used inside VenueDashboardShell');
  }
  return ctx;
}

interface VenueDashboardShellProps {
  children: React.ReactNode;
}

export function VenueDashboardShell({ children }: VenueDashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SidebarSection>('Dashboard');

  return (
    <VenueNavContext.Provider value={{ activeSection, setActiveSection }}>
      <div className="sporteo-shell">
        <VenueSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="sporteo-main-wrap">
          <div className="sporteo-utility-row">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="sporteo-menu-btn"
              aria-label="Open navigation menu"
            >
              <MenuIcon className="sporteo-icon-md" />
            </button>

            <button
              type="button"
              title="Owner account online"
              aria-label="Owner status"
              className="sporteo-status-badge"
            >
              <span className="sporteo-status-dot" />
            </button>
          </div>

          <main className="sporteo-main">{children}</main>
        </div>
      </div>
    </VenueNavContext.Provider>
  );
}
