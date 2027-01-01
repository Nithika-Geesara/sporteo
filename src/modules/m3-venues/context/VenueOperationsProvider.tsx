import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  buildCalendarSlotKey,
  INITIAL_CALENDAR_BOOKINGS,
  INITIAL_MAINTENANCE_RECORDS,
  INITIAL_VENUE_DASHBOARD_DATA,
} from '../data/mock-venue-dashboard';
import { CALENDAR_TIME_SLOTS } from '../types/venue-dashboard';
import type {
  ApprovalRequest,
  CalendarDay,
  CalendarMonth,
  CalendarSlotBooking,
  CalendarSlotId,
  CalendarWeek,
  MaintenanceRecord,
  NewMaintenanceEstimation,
  VenueItem,
} from '../types/venue-dashboard';
import { VenueOperationsContext } from './venue-operations-context';

const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatMaintenanceDateLabel(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const monthIdx = Number(parts[1]) - 1;
  const day = parts[2];
  const monthName = MONTH_SHORT_NAMES[monthIdx] ?? parts[1];
  return `${day} ${monthName} ${year}`;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'GU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface VenueOperationsProviderProps {
  children: ReactNode;
}

export function VenueOperationsProvider({ children }: VenueOperationsProviderProps) {
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(
    INITIAL_VENUE_DASHBOARD_DATA.approvals,
  );
  const [venues, setVenues] = useState<VenueItem[]>(INITIAL_VENUE_DASHBOARD_DATA.venues);
  const [calendarBookings, setCalendarBookings] = useState<
    Record<string, CalendarSlotBooking>
  >(INITIAL_CALENDAR_BOOKINGS);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>(
    INITIAL_MAINTENANCE_RECORDS,
  );
  const [selectedApprovalId, setSelectedApprovalId] = useState<string>('apr-4');
  const [todaysBookings, setTodaysBookings] = useState<number>(
    INITIAL_VENUE_DASHBOARD_DATA.todaysBookingsCount,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const selectNextPending = (updatedList: ApprovalRequest[], currentId: string) => {
    if (selectedApprovalId !== currentId) return;
    const nextPending = updatedList.find((item) => item.status === 'pending');
    setSelectedApprovalId(nextPending ? nextPending.id : '');
  };

  const approveBooking = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    if (!target || target.status !== 'pending') return;

    const slotKey = buildCalendarSlotKey(
      target.month,
      target.week,
      target.day,
      target.slotId,
    );

    if (calendarBookings[slotKey]) {
      notify(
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
    notify(
      `Approved ${target.requesterName} — booked ${target.month} Week ${target.week} ${target.day} (${target.timeRange}) on Calendar`,
    );
  };

  const rejectBooking = (id: string) => {
    const target = approvals.find((item) => item.id === id);
    if (!target) return;

    const updatedApprovals = approvals.map((item) =>
      item.id === id ? { ...item, status: 'rejected' as const } : item,
    );
    setApprovals(updatedApprovals);
    selectNextPending(updatedApprovals, id);
    notify(`Rejected ${target.requesterName}'s booking for ${target.venueName}`);
  };

  const addVenue = (newVenue: Omit<VenueItem, 'id' | 'rating' | 'reviewCount'>) => {
    const created: VenueItem = {
      ...newVenue,
      id: `venue-${Date.now()}`,
      rating: 4.8,
      reviewCount: 0,
    };
    setVenues((prev) => [...prev, created]);
    notify(`Added "${created.name}" to your active facilities`);
  };

  const createBookingRequest = (params: {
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
    notify(
      `Booking request created for ${params.requesterName} — awaiting owner approval`,
    );
  };

  const reserveSlotManually = (params: {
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
      notify('Conflict: that slot is already booked');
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
    notify(
      `Reserved ${params.month} Week ${params.week} ${params.day} for ${params.bookedBy}`,
    );
  };

  const releaseSlot = (slotKey: string) => {
    const existing = calendarBookings[slotKey];
    if (!existing) return;

    setCalendarBookings((prev) => {
      const next = { ...prev };
      delete next[slotKey];
      return next;
    });
    setTodaysBookings((prev) => Math.max(0, prev - 1));
    notify(`Released ${existing.month} Week ${existing.week} ${existing.day} slot`);
  };

  const createMaintenanceEstimation = (input: NewMaintenanceEstimation) => {
    const created: MaintenanceRecord = {
      id: `mnt-${Date.now()}`,
      arenaName: input.arenaName.trim(),
      reason: input.reason.trim(),
      startDateIso: input.startDateIso,
      dateLabel: formatMaintenanceDateLabel(input.startDateIso),
      workingHours: input.workingHours.trim() || '08:00 AM - 05:00 PM',
      estimatedDays: input.estimatedDays.trim() || '1 day',
      estimatedCost: input.estimatedCost.trim() || 'Pending quote',
      employeeDetails: input.employeeDetails.trim() || 'Assigned team',
      additionalDetails: input.additionalDetails.trim() || 'No additional notes.',
      status: 'ongoing',
    };

    setMaintenanceRecords((prev) => [created, ...prev]);
    notify(`Maintenance estimation started for "${created.arenaName}"`);
  };

  const completeMaintenanceWork = (id: string) => {
    const target = maintenanceRecords.find((item) => item.id === id);
    if (!target || target.status === 'completed') return;

    setMaintenanceRecords((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'completed' as const } : item,
      ),
    );
    notify(`Marked "${target.arenaName} — ${target.reason}" as completed`);
  };

  return (
    <VenueOperationsContext.Provider
      value={{
        approvals,
        venues,
        calendarBookings,
        maintenanceRecords,
        selectedApprovalId,
        todaysBookings,
        toastMessage,
        setSelectedApprovalId,
        approveBooking,
        rejectBooking,
        addVenue,
        createBookingRequest,
        reserveSlotManually,
        releaseSlot,
        createMaintenanceEstimation,
        completeMaintenanceWork,
        notify,
      }}
    >
      {children}
    </VenueOperationsContext.Provider>
  );
}
