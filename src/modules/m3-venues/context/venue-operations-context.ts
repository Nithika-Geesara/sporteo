import { createContext, useContext } from 'react';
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

export interface VenueOperationsContextValue {
  approvals: ApprovalRequest[];
  venues: VenueItem[];
  calendarBookings: Record<string, CalendarSlotBooking>;
  maintenanceRecords: MaintenanceRecord[];
  selectedApprovalId: string;
  todaysBookings: number;
  toastMessage: string | null;
  setSelectedApprovalId: (id: string) => void;
  approveBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
  addVenue: (venue: Omit<VenueItem, 'id' | 'rating' | 'reviewCount'>) => void;
  createBookingRequest: (params: {
    requesterName: string;
    venueName: string;
    month: CalendarMonth;
    week: CalendarWeek;
    day: CalendarDay;
    slotId: CalendarSlotId;
  }) => void;
  reserveSlotManually: (params: {
    month: CalendarMonth;
    week: CalendarWeek;
    day: CalendarDay;
    slotId: CalendarSlotId;
    venueName: string;
    bookedBy: string;
  }) => void;
  releaseSlot: (slotKey: string) => void;
  createMaintenanceEstimation: (input: NewMaintenanceEstimation) => void;
  completeMaintenanceWork: (id: string) => void;
  notify: (message: string) => void;
}

export const VenueOperationsContext =
  createContext<VenueOperationsContextValue | null>(null);

export function useVenueOperations(): VenueOperationsContextValue {
  const ctx = useContext(VenueOperationsContext);
  if (!ctx) {
    throw new Error('useVenueOperations must be used inside VenueOperationsProvider');
  }
  return ctx;
}
