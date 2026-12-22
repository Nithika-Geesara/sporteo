import { useState } from 'react';
import type { ReactNode } from 'react';
import type { SidebarSection } from '../../types/venue-dashboard';
import { MenuIcon } from './icons';
import { VenueSidebar } from './VenueSidebar';

interface VenueDashboardShellProps {
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
  children: ReactNode;
}

export function VenueDashboardShell({
  activeSection,
  onSelectSection,
  children,
}: VenueDashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sporteo-shell">
      <VenueSidebar
        activeSection={activeSection}
        onSelectSection={onSelectSection}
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
  );
}
