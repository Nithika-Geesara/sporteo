'use client';

import React, { useMemo, useState } from 'react';
import { INITIAL_VENUE_DASHBOARD_DATA } from '../../data/mock-venue-dashboard';
import type { ApprovalRequest, KpiStat, VenueItem } from '../../types/venue-dashboard';
import { SearchIcon } from './icons';
import { KpiCardsRow } from './KpiCardsRow';
import { VenueApprovalSection } from './VenueApprovalSection';
import { VenuesSection } from './VenuesSection';

function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function VenueDashboardClient() {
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
    <div className="space-y-5">
      {/* Header card matching screenshot */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#1E293B] bg-[#121A2B] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[19px] font-semibold tracking-tight text-white">
          Venue owner&apos;s Dashboard
        </h1>

        <div className="relative w-full sm:w-[300px]">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources, members, bookings..."
            aria-label="Search resources, members, bookings"
            className="w-full rounded-full border border-[#243044] bg-[#0B0F19] py-2 pr-9 pl-4 text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
          />
          <SearchIcon className="pointer-events-none absolute top-1/2 right-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>
      </div>

      {/* KPI Row */}
      <KpiCardsRow stats={kpiStats} />

      {/* Venue Approval Section */}
      <VenueApprovalSection
        approvals={filteredApprovals}
        selectedId={selectedApprovalId}
        onSelect={setSelectedApprovalId}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      {/* Venues Section */}
      <VenuesSection venues={filteredVenues} onAddVenue={handleAddVenue} />

      {/* Action feedback toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 rounded-xl border border-[#10B981]/40 bg-[#111E2B] px-4 py-3 text-xs font-medium text-emerald-300 shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
