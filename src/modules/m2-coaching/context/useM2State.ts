import { createContext, useContext } from 'react';
import type {
  AgeCategory,
  AttendedSessionItem,
  AvailabilitySlot,
  ClubInvite,
  CoachProfileData,
  CoachReview,
  CoachingSession,
  DayKey,
  EnrollFeedback,
  GroupCourse,
  SessionType,
} from '../types';

export interface M2PersistedState {
  profile: CoachProfileData;
  slots: AvailabilitySlot[];
  courses: GroupCourse[];
  sessions: CoachingSession[];
  attended: AttendedSessionItem[];
  reviews: CoachReview[];
  invites: ClubInvite[];
}

export interface NewCourseInput {
  title: string;
  sport: string;
  ageCategory: AgeCategory;
  venue: string;
  priceLkr: number;
  durationMinutes: number;
  maxSeats: number;
}

export interface M2ContextValue extends M2PersistedState {
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  updateProfile: (patch: Partial<CoachProfileData>) => void;
  addSpecialization: (tag: string) => void;
  addQualification: (qual: string) => void;
  toggleSessionType: (type: SessionType) => void;
  addDuration: (duration: string) => void;
  addProfileTimeSlot: (slot: string) => void;
  addAvailabilitySlot: (
    day: DayKey,
    time: string,
    recurring: boolean,
  ) => { ok: boolean; message: string };
  approveRescheduleSlot: (slotId: string) => { ok: boolean; message: string };
  declineRescheduleSlot: (slotId: string) => void;
  proposeSlotReschedule: (
    slotId: string,
    targetDay: DayKey,
    targetTime: string,
    reason: string,
  ) => { ok: boolean; message: string };
  createGroupCourse: (input: NewCourseInput) => GroupCourse;
  enrollInCourse: (
    courseId: string,
    playerName: string,
    playerDob: string,
  ) => Promise<EnrollFeedback>;
  bookOneOnOneSession: (input: {
    title: string;
    clientName: string;
    sessionType: SessionType;
    durationLabel: string;
    venue: string;
    priceLkr: number;
    dayNumber: number;
    time: string;
  }) => { ok: boolean; message: string };
  rescheduleSession: (
    sessionId: string,
    newDayNumber: number,
    newTime: string,
  ) => { ok: boolean; message: string };
  markAttendance: (
    attendedId: string,
    attendance: 'Present' | 'Absent',
  ) => void;
  submitVerifiedReview: (input: {
    playerName: string;
    rating: number;
    comment: string;
    sessionLabel: string;
  }) => void;
  respondToInvite: (
    inviteId: string,
    decision: 'ACCEPTED' | 'DECLINED',
  ) => void;
  verifyEmailOtp: (email: string, otp: string) => { ok: boolean; message: string };
  submitNicDocuments: (
    nicNumber: string,
    hasFront: boolean,
    hasBack: boolean,
  ) => { ok: boolean; message: string };
  resetDemoData: () => void;
}

export const M2StateContext = createContext<M2ContextValue | null>(null);

export function useM2State(): M2ContextValue {
  const ctx = useContext(M2StateContext);
  if (!ctx) {
    throw new Error('useM2State must be used inside M2StateProvider');
  }
  return ctx;
}
