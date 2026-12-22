import { useMemo, useState } from 'react';
import { INITIAL_VENUE_DASHBOARD_DATA } from '../../data/mock-venue-dashboard';
import type {
  ApprovalRequest,
  KpiStat,
  SidebarSection,
  VenueItem,
} from '../../types/venue-dashboard';
import { SearchIcon } from './icons';
import { KpiCardsRow } from './KpiCardsRow';
import { VenueApprovalSection } from './VenueApprovalSection';
import { VenuesSection } from './VenuesSection';

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

interface VenueDashboardViewProps {
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
}

export function VenueDashboardView({
  activeSection,
  onSelectSection,
}: VenueDashboardViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(
    INITIAL_VENUE_DASHBOARD_DATA.approvals,
  );
  const [venues, setVenues] = useState<VenueItem[]>(INITIAL_VENUE_DASHBOARD_DATA.venues);
  const [selectedApprovalId, setSelectedApprovalId] = useState<string>('apr-4');
  const [todaysBookings, setTodaysBookings] = useState<number>(
    INITIAL_VENUE_DASHBOARD_DATA.todaysBookingsCount,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const kpiStats: KpiStat[] = useMemo(
    () => [
      {
        id: 'active-facilities',
        label: 'Active Facilities',
        value: formatTwoDigits(venues.length),
        delta: '+8.2% vs previous month',
      },
      {
        id: 'todays-bookings',
        label: "Today's Bookings",
        value: formatTwoDigits(todaysBookings),
        delta: '+8.2% vs previous month',
      },
      {
        id: 'ongoing-maintenance',
        label: 'On going Maintenance',
        value: formatTwoDigits(INITIAL_VENUE_DASHBOARD_DATA.ongoingMaintenanceCount),
        delta: '+8.2% vs previous month',
      },
      {
        id: 'net-revenue',
        label: 'Net Revenue (90%)',
        value: `LKR ${INITIAL_VENUE_DASHBOARD_DATA.netRevenueLkrThousands}K`,
        delta: '+8.2% vs previous month',
      },
    ],
    [venues.length, todaysBookings],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApprovals = useMemo(() => {
    if (!normalizedQuery) return approvals;
    return approvals.filter(
      (item) =>
        item.requesterName.toLowerCase().includes(normalizedQuery) ||
        item.venueName.toLowerCase().includes(normalizedQuery) ||
        item.dateLabel.toLowerCase().includes(normalizedQuery),
    );
  }, [approvals, normalizedQuery]);

  const filteredVenues = useMemo(() => {
    if (!normalizedQuery) return venues;
    return venues.filter(
      (venue) =>
        venue.name.toLowerCase().includes(normalizedQuery) ||
        venue.location.toLowerCase().includes(normalizedQuery) ||
        venue.sport.toLowerCase().includes(normalizedQuery),
    );
  }, [venues, normalizedQuery]);

  const selectNextPending = (updatedList: ApprovalRequest[], currentId: string) => {
    if (selectedApprovalId !== currentId) return;
    const nextPending = updatedList.find((item) => item.status === 'pending');
    setSelectedApprovalId(nextPending ? nextPending.id : '');
  };

  const handleApprove = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    const updated = approvals.map((item) =>
      item.id === id ? { ...item, status: 'approved' as const } : item,
    );
    setApprovals(updated);
    setTodaysBookings((prev) => prev + 1);
    selectNextPending(updated, id);
    if (target) {
      showToast(`Approved ${target.requesterName}'s booking for ${target.venueName}`);
    }
  };

  const handleReject = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    const updated = approvals.map((item) =>
      item.id === id ? { ...item, status: 'rejected' as const } : item,
    );
    setApprovals(updated);
    selectNextPending(updated, id);
    if (target) {
      showToast(`Rejected ${target.requesterName}'s booking for ${target.venueName}`);
    }
  };

  const handleAddVenue = (newVenue: Omit<VenueItem, 'id' | 'rating' | 'reviewCount'>) => {
    const created: VenueItem = {
      ...newVenue,
      id: `venue-${Date.now()}`,
      rating: 4.8,
      reviewCount: 0,
    };
    setVenues((prev) => [...prev, created]);
    showToast(`Added "${created.name}" to your active facilities`);
  };

  return (
    <div className="sporteo-dashboard-stack">
      <div className="sporteo-header-card">
        <h1 className="sporteo-header-title">Venue owner&apos;s Dashboard</h1>

        <div className="sporteo-search-wrap">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources, members, bookings..."
            aria-label="Search resources, members, bookings"
            className="sporteo-search-input"
          />
          <SearchIcon className="sporteo-search-icon" />
        </div>
      </div>

      {activeSection !== 'Dashboard' ? (
        <section className="sporteo-panel">
          <div className="sporteo-panel-header">
            <h2 className="sporteo-panel-title">{activeSection}</h2>
            <button
              type="button"
              onClick={() => onSelectSection('Dashboard')}
              className="sporteo-btn-viewall"
            >
              Back to Dashboard
            </button>
          </div>
          <div className="sporteo-empty-box">
            <p className="sporteo-empty-title">{activeSection} view</p>
            <p className="sporteo-empty-sub">
              Ready for the next step. Return to Dashboard to view the main screen.
            </p>
          </div>
        </section>
      ) : (
        <>
          <KpiCardsRow stats={kpiStats} />

          <VenueApprovalSection
            approvals={filteredApprovals}
            selectedId={selectedApprovalId}
            onSelect={setSelectedApprovalId}
            onApprove={handleApprove}
            onReject={handleReject}
          />

          <VenuesSection
            venues={filteredVenues}
            onAddVenue={handleAddVenue}
            onOpenVenueProfile={() => onSelectSection('Venue Profiles')}
          />
        </>
      )}

      {toastMessage && (
        <div role="status" className="sporteo-toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
