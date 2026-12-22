import { SIDEBAR_SECTIONS } from '../../types/venue-dashboard';
import type { SidebarSection } from '../../types/venue-dashboard';
import { CloseIcon, SporteoLogoIcon } from './icons';

interface VenueSidebarProps {
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function VenueSidebar({
  activeSection,
  onSelectSection,
  mobileOpen = false,
  onCloseMobile,
}: VenueSidebarProps) {
  const renderSidebarContent = (isMobile = false) => (
    <aside className={`sporteo-sidebar ${isMobile ? '' : 'sporteo-sidebar--desktop'}`}>
      <div className="sporteo-sidebar-accent" />

      <div className="sporteo-brand">
        <button
          type="button"
          onClick={() => {
            onSelectSection('Dashboard');
            onCloseMobile?.();
          }}
          className="sporteo-brand-link"
          style={{ background: 'transparent', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer' }}
        >
          <div className="sporteo-brand-row">
            <SporteoLogoIcon className="sporteo-brand-logo" />
            <span className="sporteo-brand-name">SPORTEO</span>
          </div>
          <p className="sporteo-brand-sub">SPORTS OPERATIONS</p>
        </button>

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
        {SIDEBAR_SECTIONS.map((item) => {
          const isActive = activeSection === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                onSelectSection(item);
                onCloseMobile?.();
              }}
              className={`sporteo-nav-item ${
                isActive ? 'sporteo-nav-item--active' : ''
              }`}
            >
              {item}
            </button>
          );
        })}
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
