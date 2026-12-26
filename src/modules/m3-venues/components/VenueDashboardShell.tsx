import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useVenueOperations } from '../context/venue-operations-context';
import { MenuIcon } from './icons';
import { VenueSidebar } from './VenueSidebar';

export function VenueDashboardShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toastMessage } = useVenueOperations();

  return (
    <div className="m3-venues-root">
      <div className="sporteo-shell">
        <VenueSidebar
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

          <main className="sporteo-main">
            <Outlet />
          </main>
        </div>
      </div>

      {toastMessage && (
        <div role="status" className="sporteo-toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
