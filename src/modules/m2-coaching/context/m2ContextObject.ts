import { createContext } from 'react';

import type {
  AgeBracket,
  AttendanceStatus,
  GroupCourse,
  M2State,
  SessionKind,
} from '../types/coaching';

export interface M2ContextValue {
  state: M2State;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  // Availability
  setWeekKey: (weekKey: string) => void;
  cycleSlotStatus: (dayId: string, slotId: string) => void;
  addTimeSlot: (dayId: string, time: string) => void;
  // Courses
  addCourse: (input: {
    title: string;
    ageCategory: AgeBracket;
    venue: string;
    priceLkr: number;
    durationMinutes: number;
    capacity: number;
  }) => GroupCourse;
  incrementEnrollment: (courseId: string) => { ok: boolean; status: number; message: string };
  // Sessions
  rescheduleSession: (
    sessionId: string,
    nextDayNumber: string,
    nextDateLabel: string,
    nextTime: string,
  ) => { ok: boolean; message: string };
  // Attendance
  updateAttendanceStatus: (recordId: string, status: AttendanceStatus) => void;
  // Invites
  respondToInvite: (inviteId: string, status: 'accepted' | 'declined') => void;
  addDemoInvite: () => void;
  // Profile
  updateSessionType: (kind: SessionKind) => void;
  updateDuration: (duration: string) => void;
  addDuration: (duration: string) => void;
  addSpecialization: (spec: string) => void;
  addQualification: (qual: string) => void;
  addProfileTimeSlot: (slot: string) => void;
  // Verification
  sendEmailOtp: (email: string) => string;
  verifyEmailOtp: (code: string) => boolean;
  setNicDocument: (side: 'front' | 'back', fileName: string) => void;
  submitNicDocuments: (simulateFail?: boolean) => void;
  resetNicSubmission: () => void;
  verificationPercent: number;
  pendingInvitesCount: number;
  resetAllDemoData: () => void;
}

export const M2Context = createContext<M2ContextValue | null>(null);
