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
