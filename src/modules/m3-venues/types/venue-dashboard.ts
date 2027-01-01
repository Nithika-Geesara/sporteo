export interface VenueNavItem {
  label: string;
  to: string;
  end?: boolean;
}

export const VENUE_NAV_ITEMS: VenueNavItem[] = [
  { label: 'Dashboard', to: '/venues', end: true },
  { label: 'Venue Profiles', to: '/venues/profiles' },
  { label: 'Booking Calendar', to: '/venues/calendar' },
  { label: 'Maintenance', to: '/venues/maintenance' },
  { label: 'Revenue & Payouts', to: '/venues/revenue' },
  { label: 'Profile & Verification', to: '/venues/verification' },
];

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export const CALENDAR_MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

export type CalendarMonth = (typeof CALENDAR_MONTHS)[number];

export const CALENDAR_WEEKS = [1, 2, 3, 4, 5] as const;
export type CalendarWeek = (typeof CALENDAR_WEEKS)[number];

export const CALENDAR_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;
export type CalendarDay = (typeof CALENDAR_DAYS)[number];

export const CALENDAR_TIME_SLOTS = [
  { id: '08:00-09:00', label: '8.00 -9.00' },
  { id: '09:30-10:30', label: '9.30-10.30' },
  { id: '11:00-12:00', label: '11.00-12.00' },
  { id: '12:30-13:30', label: '12.30 -13.30' },
  { id: '14:00-15:00', label: '14.00 -15.00' },
  { id: '15:30-16:30', label: '15.30 -16.30' },
] as const;

export type CalendarSlotId = (typeof CALENDAR_TIME_SLOTS)[number]['id'];

export interface CalendarSlotBooking {
  slotKey: string;
  month: CalendarMonth;
  week: CalendarWeek;
  day: CalendarDay;
  slotId: CalendarSlotId;
  venueName: string;
  bookedBy: string;
  source: 'approved-request' | 'existing-reservation' | 'manual-block';
  approvalId?: string;
}

export interface KpiStat {
  id: 'active-facilities' | 'todays-bookings' | 'ongoing-maintenance' | 'net-revenue';
  label: string;
  value: string;
  delta: string;
}

export interface ApprovalRequest {
  id: string;
  requesterName: string;
  initials: string;
  venueName: string;
  dateLabel: string;
  timeRange: string;
  month: CalendarMonth;
  week: CalendarWeek;
  day: CalendarDay;
  slotId: CalendarSlotId;
  status: ApprovalStatus;
}

export interface VenueItem {
  id: string;
  name: string;
  location: string;
  sport: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
}

export interface VenueDashboardData {
  activeFacilitiesCount: number;
  todaysBookingsCount: number;
  ongoingMaintenanceCount: number;
  netRevenueLkrThousands: number;
  approvals: ApprovalRequest[];
  venues: VenueItem[];
}

export interface VenueFacility {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  priceAmount: number;
}

export interface VenueReview {
  id: string;
  authorName: string;
  initials: string;
  avatarUrl?: string;
  timeAgo: string;
  rating: number;
  comment: string;
}

export interface VenueOperatingHour {
  days: string;
  hours: string;
}

export interface VenueProfileData {
  id: string;
  name: string;
  subtitle: string;
  gallery: {
    id: string;
    alt: string;
    imageUrl: string;
  }[];
  locationLabel: string;
  aboutUs: string;
  phone: string;
  email: string;
  openingHoursNote: string;
  operatingHours: VenueOperatingHour[];
  rating: number;
  reviewCount: number;
  reviews: VenueReview[];
  facilities: VenueFacility[];
}

export type MaintenanceStatus = 'ongoing' | 'completed';

export interface MaintenanceRecord {
  id: string;
  arenaName: string;
  reason: string;
  startDateIso: string;
  dateLabel: string;
  workingHours: string;
  estimatedDays: string;
  estimatedCost: string;
  employeeDetails: string;
  additionalDetails: string;
  status: MaintenanceStatus;
}

export interface NewMaintenanceEstimation {
  arenaName: string;
  reason: string;
  startDateIso: string;
  workingHours: string;
  estimatedDays: string;
  estimatedCost: string;
  employeeDetails: string;
  additionalDetails: string;
}
