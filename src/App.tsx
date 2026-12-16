import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  MenuIcon,
  SearchIcon,
  SporteoLogoIcon,
  SportUserIcon,
  StarIcon,
} from '../components/dashboard/icons';
import { INITIAL_VENUE_DASHBOARD_DATA } from '../data/mock-venue-dashboard';
import type { ApprovalRequest, KpiStat, VenueItem } from '../types/venue-dashboard';
import './App.css';

const SIDEBAR_ITEMS = [
  'Dashboard',
  'Venue Profiles',
  'Booking calendar',
  'Maintenance',
  'Revenue & Payouts',
  'Profile & Verification',
] as const;

type SidebarSection = (typeof SIDEBAR_ITEMS)[number];

const DEFAULT_FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f3d2e"/>
          <stop offset="100%" stop-color="#102542"/>
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill="url(#g)"/>
      <rect x="60" y="50" width="480" height="220" rx="8" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
      <line x1="300" y1="50" x2="300" y2="270" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
      <circle cx="300" cy="160" r="36" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
    </svg>`,
  );

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

function App() {
  const [activeNav, setActiveNav] = useState<SidebarSection>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(
    INITIAL_VENUE_DASHBOARD_DATA.approvals,
  );
  const [venues, setVenues] = useState<VenueItem[]>(INITIAL_VENUE_DASHBOARD_DATA.venues);
  const [selectedApprovalId, setSelectedApprovalId] = useState<string>('apr-4');
  const [todaysBookings, setTodaysBookings] = useState<number>(
    INITIAL_VENUE_DASHBOARD_DATA.todaysBookingsCount,
  );
  const [showAllModal, setShowAllModal] = useState(false);
  const [showAddVenueModal, setShowAddVenueModal] = useState(false);
  const [newVenueName, setNewVenueName] = useState('');
  const [newVenueLocation, setNewVenueLocation] = useState('');
  const [newVenueSport, setNewVenueSport] = useState('Badminton');
  const [newVenueImage, setNewVenueImage] = useState('');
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

  const pendingApprovals = useMemo(
    () => filteredApprovals.filter((item) => item.status === 'pending'),
    [filteredApprovals],
  );

  const visibleApprovals = useMemo(
    () => pendingApprovals.slice(0, 4),
    [pendingApprovals],
  );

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

  const handleCreateVenue = (e: FormEvent) => {
    e.preventDefault();
    if (!newVenueName.trim() || !newVenueLocation.trim()) return;

    const created: VenueItem = {
      id: `venue-${Date.now()}`,
      name: newVenueName.trim(),
      location: newVenueLocation.trim(),
      sport: newVenueSport.trim() || 'Badminton',
      rating: 4.8,
      reviewCount: 0,
      imageUrl: newVenueImage.trim() || DEFAULT_FALLBACK_SVG,
    };

    setVenues((prev) => [...prev, created]);
    setNewVenueName('');
    setNewVenueLocation('');
    setNewVenueSport('Badminton');
    setNewVenueImage('');
    setShowAddVenueModal(false);
    showToast(`Added "${created.name}" to your active facilities`);
  };

  const renderSidebar = (isMobile = false) => (
    <aside className={`sporteo-sidebar ${isMobile ? '' : 'sporteo-sidebar--desktop'}`}>
      <div className="sporteo-sidebar-accent" />

      <div className="sporteo-brand">
        <div>
          <div className="sporteo-brand-row">
            <SporteoLogoIcon className="sporteo-brand-logo" />
            <span className="sporteo-brand-name">SPORTEO</span>
          </div>
          <p className="sporteo-brand-sub">SPORTS OPERATIONS</p>
        </div>

        {isMobile && (
          <button
            type="button"
            className="sporteo-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="sporteo-nav" aria-label="Venue Owner Navigation">
        {SIDEBAR_ITEMS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setActiveNav(item);
              setMobileMenuOpen(false);
            }}
            className={`sporteo-nav-item ${
              activeNav === item ? 'sporteo-nav-item--active' : ''
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );

  return (
    <div className="sporteo-shell">
      {renderSidebar(false)}

      {mobileMenuOpen && (
        <div
          className="sporteo-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>{renderSidebar(true)}</div>
        </div>
      )}

      <div className="sporteo-main-wrap">
        <div className="sporteo-utility-row">
          <button
            type="button"
            className="sporteo-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="sporteo-status-badge"
            title="Owner account online"
            aria-label="Owner status"
          >
            <span className="sporteo-status-dot" />
          </button>
        </div>

        <main className="sporteo-main">
          {/* Header Bar */}
          <header className="sporteo-header-card">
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
          </header>

          {activeNav !== 'Dashboard' ? (
            <section className="sporteo-panel">
              <div className="sporteo-panel-header">
                <h2 className="sporteo-panel-title">{activeNav}</h2>
                <button
                  type="button"
                  onClick={() => setActiveNav('Dashboard')}
                  className="sporteo-btn-viewall"
                >
                  Back to Dashboard
                </button>
              </div>
              <div className="sporteo-empty-box">
                <p className="sporteo-empty-title">{activeNav} view</p>
                <p className="sporteo-empty-sub">
                  Ready for the next step. Return to Dashboard to view the main screen.
                </p>
              </div>
            </section>
          ) : (
            <>
              {/* KPI Row */}
              <section className="sporteo-kpi-grid" aria-label="Key performance metrics">
                {kpiStats.map((stat) => (
                  <div key={stat.id} className="sporteo-kpi-card">
                    <p className="sporteo-kpi-label">{stat.label}</p>
                    <p className="sporteo-kpi-value">{stat.value}</p>
                    <p className="sporteo-kpi-delta">{stat.delta}</p>
                  </div>
                ))}
              </section>

              {/* Venue Approval Section */}
              <section className="sporteo-panel" aria-label="Venue Approval Section">
                <div className="sporteo-panel-header">
                  <h2 className="sporteo-panel-title">Venue Approval Section</h2>
                  {pendingApprovals.length > 0 && (
                    <span className="sporteo-panel-count">
                      {pendingApprovals.length} pending
                    </span>
                  )}
                </div>

                {visibleApprovals.length === 0 ? (
                  <div className="sporteo-empty-box">
                    <p className="sporteo-empty-title">
                      No pending venue booking approvals
                    </p>
                    <p className="sporteo-empty-sub">
                      Reviewed requests can be inspected via View All.
                    </p>
                  </div>
                ) : (
                  <div className="sporteo-approval-grid">
                    {visibleApprovals.map((request) => {
                      const isSelected = request.id === selectedApprovalId;

                      return (
                        <article
                          key={request.id}
                          onClick={() => setSelectedApprovalId(request.id)}
                          className={`sporteo-approval-card ${
                            isSelected ? 'sporteo-approval-card--selected' : ''
                          }`}
                        >
                          <div className="sporteo-requester">
                            <div className="sporteo-avatar">{request.initials}</div>
                            <span className="sporteo-requester-name">
                              {request.requesterName}
                            </span>
                          </div>

                          <div className="sporteo-meta-list">
                            <div className="sporteo-meta-row">
                              <MapPinIcon className="sporteo-meta-icon" />
                              <span>{request.venueName}</span>
                            </div>
                            <div className="sporteo-meta-row">
                              <CalendarIcon className="sporteo-meta-icon" />
                              <span>{request.dateLabel}</span>
                            </div>
                            <div className="sporteo-meta-row">
                              <ClockIcon className="sporteo-meta-icon" />
                              <span>{request.timeRange}</span>
                            </div>
                          </div>

                          <div className="sporteo-card-actions">
                            <button
                              type="button"
                              className="sporteo-btn-approve"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleApprove(request.id);
                              }}
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              className="sporteo-btn-reject"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReject(request.id);
                              }}
                            >
                              Reject
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                <div className="sporteo-panel-footer">
                  <button
                    type="button"
                    className="sporteo-btn-viewall"
                    onClick={() => setShowAllModal(true)}
                  >
                    <span>View All</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </section>

              {/* Venues Section */}
              <section className="sporteo-panel" aria-label="Venues">
                <div className="sporteo-panel-header">
                  <h2 className="sporteo-panel-title">Venues</h2>
                  <button
                    type="button"
                    className="sporteo-btn-add"
                    onClick={() => setShowAddVenueModal(true)}
                  >
                    Add
                  </button>
                </div>

                {filteredVenues.length === 0 ? (
                  <div className="sporteo-empty-box">
                    <p className="sporteo-empty-title">No matching venues found</p>
                    <p className="sporteo-empty-sub">
                      Try adjusting your search query or add a new venue.
                    </p>
                  </div>
                ) : (
                  <div className="sporteo-venues-grid">
                    {filteredVenues.map((venue) => (
                      <article key={venue.id} className="sporteo-venue-card">
                        <div className="sporteo-venue-thumb">
                          <img
                            src={venue.imageUrl}
                            alt={venue.name}
                            onError={(e) => {
                              e.currentTarget.src = DEFAULT_FALLBACK_SVG;
                            }}
                          />
                        </div>

                        <h3 className="sporteo-venue-title">{venue.name}</h3>

                        <div className="sporteo-venue-location">
                          <MapPinIcon className="h-3 w-3 shrink-0" />
                          <span>{venue.location}</span>
                        </div>

                        <div className="sporteo-sport-pill">
                          <SportUserIcon className="h-3.5 w-3.5" />
                          <span>{venue.sport}</span>
                        </div>

                        <div className="sporteo-rating-row">
                          <StarIcon className="sporteo-star-icon" />
                          <span className="sporteo-rating-score">
                            {venue.rating.toFixed(1)}
                          </span>
                          <span className="sporteo-rating-reviews">
                            ({venue.reviewCount} reviews)
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>

      {/* View All Modal */}
      {showAllModal && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vite-all-approvals-title"
        >
          <div className="sporteo-modal">
            <div className="sporteo-modal-header">
              <div>
                <h3 id="vite-all-approvals-title" className="sporteo-modal-title">
                  All Venue Approval Requests
                </h3>
                <p className="sporteo-modal-sub">
                  Review pending and processed booking requests
                </p>
              </div>
              <button
                type="button"
                className="sporteo-close-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setShowAllModal(false)}
                aria-label="Close modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="sporteo-modal-list">
              {approvals.map((item) => (
                <div key={item.id} className="sporteo-modal-row">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#fff' }}>
                        {item.requesterName}
                      </span>
                      <span className={`sporteo-badge sporteo-badge--${item.status}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="sporteo-modal-sub" style={{ marginTop: 4 }}>
                      {item.venueName} • {item.dateLabel} • {item.timeRange}
                    </p>
                  </div>

                  {item.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="sporteo-btn-approve"
                        onClick={() => handleApprove(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="sporteo-btn-reject"
                        onClick={() => handleReject(item.id)}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Venue Modal */}
      {showAddVenueModal && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vite-add-venue-title"
        >
          <div className="sporteo-modal sporteo-modal--sm">
            <div className="sporteo-modal-header">
              <h3 id="vite-add-venue-title" className="sporteo-modal-title">
                Add New Venue
              </h3>
              <button
                type="button"
                className="sporteo-close-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setShowAddVenueModal(false)}
                aria-label="Close add venue modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <form className="sporteo-form" onSubmit={handleCreateVenue}>
              <div>
                <label className="sporteo-field-label">Venue Name</label>
                <input
                  type="text"
                  required
                  value={newVenueName}
                  onChange={(e) => setNewVenueName(e.target.value)}
                  placeholder="e.g. Futsal Arena B"
                  className="sporteo-input"
                />
              </div>

              <div>
                <label className="sporteo-field-label">Location</label>
                <input
                  type="text"
                  required
                  value={newVenueLocation}
                  onChange={(e) => setNewVenueLocation(e.target.value)}
                  placeholder="e.g. Kandy, Sri Lanka"
                  className="sporteo-input"
                />
              </div>

              <div>
                <label className="sporteo-field-label">Sport Category</label>
                <select
                  value={newVenueSport}
                  onChange={(e) => setNewVenueSport(e.target.value)}
                  className="sporteo-input"
                >
                  <option value="Badminton">Badminton</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Swimming">Swimming</option>
                  <option value="Futsal">Futsal</option>
                  <option value="Tennis">Tennis</option>
                </select>
              </div>

              <div>
                <label className="sporteo-field-label">Cover Image URL (optional)</label>
                <input
                  type="url"
                  value={newVenueImage}
                  onChange={(e) => setNewVenueImage(e.target.value)}
                  placeholder="https://..."
                  className="sporteo-input"
                />
              </div>

              <div className="sporteo-form-actions">
                <button
                  type="button"
                  className="sporteo-btn-cancel"
                  onClick={() => setShowAddVenueModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="sporteo-btn-add">
                  Save Venue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div role="status" className="sporteo-toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
