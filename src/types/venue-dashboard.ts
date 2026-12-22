export const SIDEBAR_SECTIONS = [
  'Dashboard',
  'Venue Profiles',
  'Booking calendar',
  'Maintenance',
  'Revenue & Payouts',
  'Profile & Verification',
] as const;

export type SidebarSection = (typeof SIDEBAR_SECTIONS)[number];

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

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
