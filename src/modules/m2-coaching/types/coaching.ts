export type SlotStatus = 'free' | 'pending' | 'booked';

export interface TimeSlot {
  id: string;
  time: string;
  status: SlotStatus;
  label?: string;
}

export interface DayAvailability {
  id: string;
  dayShort: string;
  dateLabel: string;
  dayNumber: string;
  slots: TimeSlot[];
}

export type AgeBracket = '8-12' | '13-19' | '18+' | '20+';

export interface GroupCourse {
  id: string;
  title: string;
  ageCategory: AgeBracket;
  ageLabel: string;
  venue: string;
  durationMinutes: number;
  priceLkr: number;
  enrolled: number;
  capacity: number;
  sport: string;
}

export type SessionKind = 'Individual' | 'Group' | 'Online';

export interface CoachingSession {
  id: string;
  dayNumber: string;
  dateLabel: string;
  title: string;
  clientLabel: string;
  kind: SessionKind;
  durationLabel: string;
  venue: string;
  priceLkr: number;
  time: string;
  status: 'scheduled' | 'rescheduled' | 'completed';
}

export type AttendanceStatus = 'Completed' | 'Pending Review' | 'Present' | 'Absent';

export interface AttendanceRecord {
  id: string;
  dateShort: string;
  time: string;
  participant: string;
  subtitle: string;
  status: AttendanceStatus;
  month: string;
}

export interface PlayerReview {
  id: string;
  playerName: string;
  rating: number;
  comment: string;
  month: string;
}

export type InviteStatus = 'pending' | 'accepted' | 'declined';

export interface ClubInvite {
  id: string;
  clubName: string;
  logo: string;
  roleSummary: string;
  description: string;
  expiresInDays: number;
  status: InviteStatus;
}

export type VerificationStepState =
  | 'verified'
  | 'incomplete'
  | 'not_submitted'
  | 'pending_review'
  | 'unsuccessful';

export interface VerificationState {
  phoneStatus: VerificationStepState;
  emailStatus: VerificationStepState;
  nicStatus: VerificationStepState;
  email: string;
  otpSent: boolean;
  demoOtp: string;
  nicFrontName: string | null;
  nicBackName: string | null;
  nicNumber: string;
  rejectionReason: string | null;
}

export interface CoachProfile {
  name: string;
  rating: number;
  bio: string;
  specializations: string[];
  qualifications: string[];
  selectedSessionType: SessionKind;
  selectedDuration: string;
  durations: string[];
  availableTimeSlots: string[];
  hourlyRateLkr: number;
}

export interface EarningEntry {
  id: string;
  date: string;
  description: string;
  source: '1-on-1 Session' | 'Group Course';
  grossLkr: number;
  platformFeeLkr: number;
  netPayoutLkr: number;
  status: 'Paid' | 'Pending';
}

export interface M2State {
  profile: CoachProfile;
  weekKey: string;
  availabilityByWeek: Record<string, DayAvailability[]>;
  courses: GroupCourse[];
  sessions: CoachingSession[];
  attendance: AttendanceRecord[];
  reviews: PlayerReview[];
  invites: ClubInvite[];
  earnings: EarningEntry[];
  verification: VerificationState;
}
