import { useEffect, useState } from 'react';
import { VenueDashboardShell } from './components/dashboard/VenueDashboardShell';
import { VenueDashboardView } from './components/dashboard/VenueDashboardView';
import { VenueProfileView } from './components/dashboard/VenueProfileView';
import type { SidebarSection } from './types/venue-dashboard';

function getSectionFromPath(pathname: string): SidebarSection {
  if (pathname.startsWith('/dashboard/venue/profiles')) {
    return 'Venue Profiles';
  }
  return 'Dashboard';
}

function getPathForSection(section: SidebarSection): string {
  if (section === 'Venue Profiles') {
    return '/dashboard/venue/profiles';
  }
  return '/dashboard/venue';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SidebarSection>(() =>
    getSectionFromPath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setActiveSection(getSectionFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectSection = (section: SidebarSection) => {
    setActiveSection(section);
    const nextPath = getPathForSection(section);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  return (
    <VenueDashboardShell
      activeSection={activeSection}
      onSelectSection={handleSelectSection}
    >
      {activeSection === 'Venue Profiles' ? (
        <VenueProfileView />
      ) : (
        <VenueDashboardView
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />
      )}
    </VenueDashboardShell>
  );
}
