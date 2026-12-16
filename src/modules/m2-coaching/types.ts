export type AgeCategory = '8-12' | '13-19' | '20+';
export type SlotStatus = 'Free' | 'Booked' | 'Pending';
export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
export type SessionType = 'Individual' | 'Group' | 'Online';

export interface CoachProfileData {
  coachId: string;
  displayName: string;
  email: string;
  phone: string;
  bio: string;
  sports: string[];
  specializations: string[];
  qualifications: string[];
  hourlyRateLkr: number;
  rating: number;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  tpVerified: boolean;
  emailVerified: boolean;
  nicSubmitted: boolean;
  nicNumber: string;
  sessionTypes: SessionType[];
  durations: string[];
  availableTimeSlots: string[];
}

export interface AvailabilitySlot {
  id: string;
  day: DayKey;
  dateLabel: string;
  time: string;
  status: SlotStatus;
  recurring: boolean;
  playerName?: string;
  sessionTitle?: string;
  rescheduleProposal?: {
    requestedBy: string;
    targetDay: DayKey;
    targetTime: string;
    reason: string;
  };
}

export interface GroupCourse {
  id: string;
  title: string;
  sport: string;
  ageCategory: AgeCategory;
  venue: string;
  durationMinutes: number;
  priceLkr: number;
  maxSeats: number;
  enrolledSeats: number;
  scheduleLabel: string;
}

export interface CoachingSession {
  id: string;
  title: string;
  clientName: string;
  sessionType: SessionType;
  durationLabel: string;
  venue: string;
  priceLkr: number;
  dayNumber: number;
  monthLabel: string;
  time: string;
  status: 'Scheduled' | 'Reschedule Proposed' | 'Completed' | 'Cancelled';
  attendance: 'Pending' | 'Present' | 'Absent';
}

export interface AttendedSessionItem {
  id: string;
  dateLabel: string;
  time: string;
  playerOrGroup: string;
  summary: string;
  status: 'Completed' | 'Pending Review';
  attendance: 'Present' | 'Absent' | 'Unmarked';
}

export interface CoachReview {
  id: string;
  playerName: string;
  rating: number;
  comment: string;
  sessionLabel: string;
  verifiedBooking: boolean;
  createdAt: string;
}

export interface ClubInvite {
  id: string;
  clubName: string;
  clubLogo: string;
  roleLine: string;
  description: string;
  expiresInDays: number;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
}

export interface EnrollFeedback {
  ok: boolean;
  statusCode: number;
  computedAge: number;
  message: string;
}
