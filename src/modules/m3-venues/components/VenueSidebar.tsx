import { Link, NavLink } from 'react-router-dom';
import { VENUE_NAV_ITEMS } from '../types/venue-dashboard';
import { CloseIcon, SporteoLogoIcon } from './icons';

interface VenueSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function VenueSidebar({
  mobileOpen = false,
  onCloseMobile,
}: VenueSidebarProps) {
  const renderSidebarContent = (isMobile = false) => (
    <aside className={`sporteo-sidebar ${isMobile ? '' : 'sporteo-sidebar--desktop'}`}>
      <div className="sporteo-sidebar-accent" />

      <div className="sporteo-brand">
        <Link
          to="/venues"
          onClick={onCloseMobile}
          className="sporteo-brand-link"
        >
          <div className="sporteo-brand-row">
            <SporteoLogoIcon className="sporteo-brand-logo" />
            <span className="sporteo-brand-name">SPORTEO</span>
          </div>
          <p className="sporteo-brand-sub">SPORTS OPERATIONS</p>
        </Link>

        {isMobile && onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="sporteo-close-btn sporteo-close-btn--always"
            aria-label="Close navigation menu"
          >
            <CloseIcon className="sporteo-icon-md" />
          </button>
        )}
      </div>

      <nav className="sporteo-nav" aria-label="Venue Owner Navigation">
        {VENUE_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `sporteo-nav-item ${isActive ? 'sporteo-nav-item--active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );

  return (
    <>
      {renderSidebarContent(false)}

      {mobileOpen && (
        <div className="sporteo-mobile-drawer">
          <div
            className="sporteo-mobile-backdrop"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="sporteo-mobile-panel">{renderSidebarContent(true)}</div>
        </div>
      )}
    </>
  );
}
