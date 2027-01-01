import { useMemo, useState } from 'react';
import { KpiCardsRow } from '../components/KpiCardsRow';
import { VenueApprovalSection } from '../components/VenueApprovalSection';
import { VenuesSection } from '../components/VenuesSection';
import { SearchIcon } from '../components/icons';
import { useVenueOperations } from '../context/venue-operations-context';
import { INITIAL_VENUE_DASHBOARD_DATA } from '../data/mock-venue-dashboard';
import type { KpiStat } from '../types/venue-dashboard';

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function VenueDashboardPage() {
  const {
    approvals,
    venues,
    maintenanceRecords,
    todaysBookings,
    selectedApprovalId,
    setSelectedApprovalId,
    approveBooking,
    rejectBooking,
    addVenue,
  } = useVenueOperations();

  const [searchQuery, setSearchQuery] = useState('');

  const ongoingMaintenanceCount = useMemo(
    () => maintenanceRecords.filter((item) => item.status === 'ongoing').length,
    [maintenanceRecords],
  );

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
        value: formatTwoDigits(ongoingMaintenanceCount),
        delta: '+8.2% vs previous month',
      },
      {
        id: 'net-revenue',
        label: 'Net Revenue (90%)',
        value: `LKR ${INITIAL_VENUE_DASHBOARD_DATA.netRevenueLkrThousands}K`,
        delta: '+8.2% vs previous month',
      },
    ],
    [venues.length, todaysBookings, ongoingMaintenanceCount],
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

      <KpiCardsRow stats={kpiStats} />

      <VenueApprovalSection
        approvals={filteredApprovals}
        selectedId={selectedApprovalId}
        onSelect={setSelectedApprovalId}
        onApprove={approveBooking}
        onReject={rejectBooking}
      />

      <VenuesSection venues={filteredVenues} onAddVenue={addVenue} />
    </div>
  );
}
