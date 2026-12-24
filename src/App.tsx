import { useEffect, useState } from 'react';
import { BookingCalendarView } from './components/dashboard/BookingCalendarView';
import { VenueDashboardShell } from './components/dashboard/VenueDashboardShell';
import { VenueDashboardView } from './components/dashboard/VenueDashboardView';
import { VenueProfileView } from './components/dashboard/VenueProfileView';
import {
  buildCalendarSlotKey,
  INITIAL_CALENDAR_BOOKINGS,
  INITIAL_VENUE_DASHBOARD_DATA,
} from './data/mock-venue-dashboard';
import { CALENDAR_TIME_SLOTS } from './types/venue-dashboard';
import type {
  ApprovalRequest,
  CalendarDay,
  CalendarMonth,
  CalendarSlotBooking,
  CalendarSlotId,
  CalendarWeek,
  SidebarSection,
  VenueItem,
} from './types/venue-dashboard';

function getSectionFromPath(pathname: string): SidebarSection {
  if (pathname.startsWith('/dashboard/venue/profiles')) {
    return 'Venue Profiles';
  }
  if (
    pathname.startsWith('/venue/calendar') ||
    pathname.startsWith('/dashboard/venue/calendar')
  ) {
    return 'Booking Calendar';
  }
  return 'Dashboard';
}

function getPathForSection(section: SidebarSection): string {
  if (section === 'Venue Profiles') {
    return '/dashboard/venue/profiles';
  }
  if (section === 'Booking Calendar') {
    return '/venue/calendar';
  }
  return '/dashboard/venue';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SidebarSection>(() =>
    getSectionFromPath(window.location.pathname),
  );
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(
    INITIAL_VENUE_DASHBOARD_DATA.approvals,
  );
  const [venues, setVenues] = useState<VenueItem[]>(INITIAL_VENUE_DASHBOARD_DATA.venues);
  const [calendarBookings, setCalendarBookings] = useState<
    Record<string, CalendarSlotBooking>
  >(INITIAL_CALENDAR_BOOKINGS);
  const [selectedApprovalId, setSelectedApprovalId] = useState<string>('apr-4');
  const [todaysBookings, setTodaysBookings] = useState<number>(
    INITIAL_VENUE_DASHBOARD_DATA.todaysBookingsCount,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  };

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

  const selectNextPending = (updatedList: ApprovalRequest[], currentId: string) => {
    if (selectedApprovalId !== currentId) return;
    const nextPending = updatedList.find((item) => item.status === 'pending');
    setSelectedApprovalId(nextPending ? nextPending.id : '');
  };

  const handleApproveBooking = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    if (!target || target.status !== 'pending') return;

    const slotKey = buildCalendarSlotKey(
      target.month,
      target.week,
      target.day,
      target.slotId,
    );

    // Conflict guard: prevent double-booking an already booked calendar slot
    if (calendarBookings[slotKey]) {
      showToast(
        `Conflict: ${target.month} Week ${target.week} (${target.day} ${target.timeRange}) is already booked`,
      );
      return;
    }

    const updatedApprovals = approvals.map((item) =>
      item.id === id ? { ...item, status: 'approved' as const } : item,
    );

    setApprovals(updatedApprovals);
    setCalendarBookings((prev) => ({
      ...prev,
      [slotKey]: {
        slotKey,
        month: target.month,
        week: target.week,
        day: target.day,
        slotId: target.slotId,
        venueName: target.venueName,
        bookedBy: target.requesterName,
        source: 'approved-request',
        approvalId: target.id,
      },
    }));
    setTodaysBookings((prev) => prev + 1);
    selectNextPending(updatedApprovals, id);
    showToast(
      `Approved ${target.requesterName} — booked ${target.month} Week ${target.week} ${target.day} (${target.timeRange}) on Calendar`,
    );
  };

  const handleRejectBooking = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    if (!target) return;

    const updatedApprovals = approvals.map((item) =>
      item.id === id ? { ...item, status: 'rejected' as const } : item,
    );
    setApprovals(updatedApprovals);
    selectNextPending(updatedApprovals, id);
    showToast(`Rejected ${target.requesterName}'s booking for ${target.venueName}`);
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

  const handleCreateBookingRequest = (params: {
    requesterName: string;
    venueName: string;
    month: CalendarMonth;
    week: CalendarWeek;
    day: CalendarDay;
    slotId: CalendarSlotId;
  }) => {
    const slotMeta = CALENDAR_TIME_SLOTS.find((s) => s.id === params.slotId);
    const created: ApprovalRequest = {
      id: `apr-${Date.now()}`,
      requesterName: params.requesterName,
      initials: getInitials(params.requesterName),
      venueName: params.venueName,
      dateLabel: `${params.month} • Week ${params.week} (${params.day})`,
      timeRange: slotMeta?.label ?? params.slotId,
      month: params.month,
      week: params.week,
      day: params.day,
      slotId: params.slotId,
      status: 'pending',
    };

    setApprovals((prev) => [created, ...prev]);
    setSelectedApprovalId(created.id);
    showToast(
      `Booking request created for ${params.requesterName} — awaiting owner approval`,
    );
  };

  const handleReserveSlotManually = (params: {
    month: CalendarMonth;
    week: CalendarWeek;
    day: CalendarDay;
    slotId: CalendarSlotId;
    venueName: string;
    bookedBy: string;
  }) => {
    const slotKey = buildCalendarSlotKey(
      params.month,
      params.week,
      params.day,
      params.slotId,
    );
    if (calendarBookings[slotKey]) {
      showToast('Conflict: that slot is already booked');
      return;
    }

    setCalendarBookings((prev) => ({
      ...prev,
      [slotKey]: {
        slotKey,
        month: params.month,
        week: params.week,
        day: params.day,
        slotId: params.slotId,
        venueName: params.venueName,
        bookedBy: params.bookedBy,
        source: 'manual-block',
      },
    }));
    setTodaysBookings((prev) => prev + 1);
    showToast(`Reserved ${params.month} Week ${params.week} ${params.day} for ${params.bookedBy}`);
  };

  const handleReleaseSlot = (slotKey: string) => {
    const existing = calendarBookings[slotKey];
    if (!existing) return;

    setCalendarBookings((prev) => {
      const next = { ...prev };
      delete next[slotKey];
      return next;
    });
    setTodaysBookings((prev) => Math.max(0, prev - 1));
    showToast(`Released ${existing.month} Week ${existing.week} ${existing.day} slot`);
  };

  return (
    <>
      <VenueDashboardShell
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      >
        {activeSection === 'Venue Profiles' ? (
          <VenueProfileView
            onCreateBookingRequest={handleCreateBookingRequest}
            onNotify={showToast}
          />
        ) : activeSection === 'Booking Calendar' ? (
          <BookingCalendarView
            approvals={approvals}
            venues={venues}
            calendarBookings={calendarBookings}
            onApproveBooking={handleApproveBooking}
            onRejectBooking={handleRejectBooking}
            onReserveSlotManually={handleReserveSlotManually}
            onReleaseSlot={handleReleaseSlot}
            onCompleteVerification={() =>
              showToast('Verification checklist is up to date')
            }
          />
        ) : (
          <VenueDashboardView
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            approvals={approvals}
            venues={venues}
            todaysBookings={todaysBookings}
            selectedApprovalId={selectedApprovalId}
            onSelectApproval={setSelectedApprovalId}
            onApproveBooking={handleApproveBooking}
            onRejectBooking={handleRejectBooking}
            onAddVenue={handleAddVenue}
          />
        )}
      </VenueDashboardShell>

      {toastMessage && (
        <div role="status" className="sporteo-toast">
          {toastMessage}
        </div>
      )}
    </>
  );
}
