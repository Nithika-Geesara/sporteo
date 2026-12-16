import {
  type ReactNode,
  useEffect,
  useState,
} from 'react';
import {
  INITIAL_ATTENDED_SESSIONS,
  INITIAL_AVAILABILITY_SLOTS,
  INITIAL_CLUB_INVITES,
  INITIAL_COACH_PROFILE,
  INITIAL_GROUP_COURSES,
  INITIAL_REVIEWS,
  INITIAL_SESSIONS,
} from '../data/mockCoachingData';
import {
  enrollPlayerInCourse,
  hasCalendarOverlap,
  isValidSriLankanNic,
} from '../services/coachingService';
import type {
  AvailabilitySlot,
  CoachProfileData,
  CoachReview,
  CoachingSession,
  DayKey,
  EnrollFeedback,
  GroupCourse,
  SessionType,
} from '../types';
import {
  M2StateContext,
  type M2PersistedState,
  type NewCourseInput,
} from './useM2State';

const STORAGE_KEY = 'sporteo_m2_coaching_state_v1';

const DAY_DATE_LABELS: Record<DayKey, string> = {
  Mon: 'Oct 26',
  Tue: 'Oct 27',
  Wed: 'Oct 28',
  Thu: 'Oct 29',
  Fri: 'Oct 30',
  Sat: 'Oct 31',
  Sun: 'Nov 1',
};

function loadInitialState(): M2PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as M2PersistedState;
    }
  } catch {
    // Ignore storage read issues
  }
  return {
    profile: INITIAL_COACH_PROFILE,
    slots: INITIAL_AVAILABILITY_SLOTS,
    courses: INITIAL_GROUP_COURSES,
    sessions: INITIAL_SESSIONS,
    attended: INITIAL_ATTENDED_SESSIONS,
    reviews: INITIAL_REVIEWS,
    invites: INITIAL_CLUB_INVITES,
  };
}

export function M2StateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<M2PersistedState>(loadInitialState);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const updateProfile = (patch: Partial<CoachProfileData>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const addSpecialization = (tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.profile.specializations.includes(clean)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          specializations: [...prev.profile.specializations, clean],
        },
      };
    });
  };

  const addQualification = (qual: string) => {
    const clean = qual.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        qualifications: [...prev.profile.qualifications, clean],
      },
    }));
  };

  const toggleSessionType = (type: SessionType) => {
    setState((prev) => {
      const exists = prev.profile.sessionTypes.includes(type);
      const next = exists
        ? prev.profile.sessionTypes.filter((t) => t !== type)
        : [...prev.profile.sessionTypes, type];
      return {
        ...prev,
        profile: {
          ...prev.profile,
          sessionTypes: next.length > 0 ? next : [type],
        },
      };
    });
  };

  const addDuration = (duration: string) => {
    const clean = duration.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.profile.durations.includes(clean)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          durations: [...prev.profile.durations, clean],
        },
      };
    });
  };

  const addProfileTimeSlot = (slot: string) => {
    const clean = slot.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.profile.availableTimeSlots.includes(clean)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          availableTimeSlots: [...prev.profile.availableTimeSlots, clean],
        },
      };
    });
  };

  const addAvailabilitySlot = (
    day: DayKey,
    time: string,
    recurring: boolean,
  ): { ok: boolean; message: string } => {
    const cleanTime = time.trim();
    const duplicate = state.slots.find(
      (s) => s.day === day && s.time === cleanTime,
    );
    if (duplicate) {
      return {
        ok: false,
        message: `Conflict: ${day} at ${cleanTime} already exists (${duplicate.status}).`,
      };
    }
    const newSlot: AvailabilitySlot = {
      id: `slot-${day.toLowerCase()}-${Date.now()}`,
      day,
      dateLabel: DAY_DATE_LABELS[day],
      time: cleanTime,
      status: 'Free',
      recurring,
    };
    setState((prev) => ({
      ...prev,
      slots: [...prev.slots, newSlot].sort((a, b) =>
        a.time.localeCompare(b.time),
      ),
    }));
    return {
      ok: true,
      message: `Published ${recurring ? 'recurring weekly' : 'one-time'} slot on ${day} (${cleanTime}).`,
    };
  };

  const approveRescheduleSlot = (
    slotId: string,
  ): { ok: boolean; message: string } => {
    const source = state.slots.find((s) => s.id === slotId);
    if (!source || !source.rescheduleProposal) {
      return { ok: false, message: 'No reschedule proposal found.' };
    }
    const { targetDay, targetTime, requestedBy } = source.rescheduleProposal;
    const conflict = hasCalendarOverlap(
      state.slots,
      targetDay,
      targetTime,
      slotId,
    );
    if (conflict) {
      return {
        ok: false,
        message: `Overlap detected on ${targetDay} at ${targetTime} (${conflict.status}: ${conflict.playerName ?? 'Reserved'}). Cannot approve.`,
      };
    }

    setState((prev) => {
      const updated = prev.slots.map((s) => {
        if (s.id === slotId) {
          return {
            ...s,
            status: 'Free' as const,
            playerName: undefined,
            sessionTitle: undefined,
            rescheduleProposal: undefined,
          };
        }
        if (s.day === targetDay && s.time === targetTime) {
          return {
            ...s,
            status: 'Booked' as const,
            playerName: requestedBy,
            sessionTitle: source.sessionTitle ?? 'Rescheduled Session',
            rescheduleProposal: undefined,
          };
        }
        return s;
      });

      const targetExists = updated.some(
        (s) => s.day === targetDay && s.time === targetTime,
      );
      if (!targetExists) {
        updated.push({
          id: `slot-${targetDay.toLowerCase()}-${Date.now()}`,
          day: targetDay,
          dateLabel: DAY_DATE_LABELS[targetDay],
          time: targetTime,
          status: 'Booked',
          recurring: true,
          playerName: requestedBy,
          sessionTitle: source.sessionTitle ?? 'Rescheduled Session',
        });
      }
      return { ...prev, slots: updated };
    });

    return {
      ok: true,
      message: `Approved conflict-free move for ${requestedBy} to ${targetDay} ${targetTime}.`,
    };
  };

  const declineRescheduleSlot = (slotId: string) => {
    setState((prev) => ({
      ...prev,
      slots: prev.slots.map((s) =>
        s.id === slotId
          ? { ...s, status: 'Booked', rescheduleProposal: undefined }
          : s,
      ),
    }));
  };

  const proposeSlotReschedule = (
    slotId: string,
    targetDay: DayKey,
    targetTime: string,
    reason: string,
  ): { ok: boolean; message: string } => {
    const conflict = hasCalendarOverlap(
      state.slots,
      targetDay,
      targetTime,
      slotId,
    );
    if (conflict) {
      return {
        ok: false,
        message: `Calendar conflict: ${targetDay} ${targetTime} is already ${conflict.status}.`,
      };
    }

    setState((prev) => ({
      ...prev,
      slots: prev.slots.map((s) =>
        s.id === slotId
          ? {
              ...s,
              status: 'Pending',
              rescheduleProposal: {
                requestedBy: s.playerName ?? 'Coach Proposal',
                targetDay,
                targetTime,
                reason: reason.trim() || 'Coach requested time adjustment',
              },
            }
          : s,
      ),
    }));

    return {
      ok: true,
      message: `Reschedule proposal sent for ${targetDay} at ${targetTime}.`,
    };
  };

  const createGroupCourse = (input: NewCourseInput): GroupCourse => {
    const created: GroupCourse = {
      id: `course-${Date.now()}`,
      title: input.title.trim(),
      sport: input.sport.trim() || 'Cricket',
      ageCategory: input.ageCategory,
      venue: input.venue.trim(),
      durationMinutes: input.durationMinutes,
      priceLkr: input.priceLkr,
      maxSeats: input.maxSeats,
      enrolledSeats: 0,
      scheduleLabel: 'Weekly Batch',
    };
    setState((prev) => ({
      ...prev,
      courses: [created, ...prev.courses],
    }));
    return created;
  };

  const enrollInCourse = async (
    courseId: string,
    _playerName: string,
    playerDob: string,
  ): Promise<EnrollFeedback> => {
    const target = state.courses.find((c) => c.id === courseId);
    if (!target) {
      return {
        ok: false,
        statusCode: 404,
        computedAge: 0,
        message: 'Course not found.',
      };
    }

    const result = await enrollPlayerInCourse(target, playerDob);
    if (result.ok) {
      setState((prev) => ({
        ...prev,
        courses: prev.courses.map((c) =>
          c.id === courseId
            ? {
                ...c,
                enrolledSeats: Math.min(c.maxSeats, c.enrolledSeats + 1),
              }
            : c,
        ),
      }));
    }
    return result;
  };

  const bookOneOnOneSession = (input: {
    title: string;
    clientName: string;
    sessionType: SessionType;
    durationLabel: string;
    venue: string;
    priceLkr: number;
    dayNumber: number;
    time: string;
  }): { ok: boolean; message: string } => {
    const overlap = state.sessions.find(
      (s) =>
        s.dayNumber === input.dayNumber &&
        s.time === input.time &&
        s.status !== 'Cancelled',
    );
    if (overlap) {
      return {
        ok: false,
        message: `Conflict: Oct ${input.dayNumber} at ${input.time} is already booked (${overlap.title}).`,
      };
    }

    const created: CoachingSession = {
      id: `sess-${Date.now()}`,
      title: input.title.trim(),
      clientName: input.clientName.trim(),
      sessionType: input.sessionType,
      durationLabel: input.durationLabel,
      venue: input.venue.trim(),
      priceLkr: input.priceLkr,
      dayNumber: input.dayNumber,
      monthLabel: 'October 2026',
      time: input.time,
      status: 'Scheduled',
      attendance: 'Pending',
    };

    setState((prev) => ({
      ...prev,
      sessions: [created, ...prev.sessions],
    }));
    return { ok: true, message: '1-on-1 session scheduled.' };
  };

  const rescheduleSession = (
    sessionId: string,
    newDayNumber: number,
    newTime: string,
  ): { ok: boolean; message: string } => {
    const overlap = state.sessions.find(
      (s) =>
        s.id !== sessionId &&
        s.dayNumber === newDayNumber &&
        s.time === newTime &&
        s.status !== 'Cancelled',
    );
    if (overlap) {
      return {
        ok: false,
        message: `Overlap conflict: Oct ${newDayNumber} at ${newTime} already has "${overlap.title}".`,
      };
    }

    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              dayNumber: newDayNumber,
              time: newTime,
              status: 'Reschedule Proposed',
            }
          : s,
      ),
    }));

    return {
      ok: true,
      message: `Conflict-free reschedule proposed for Oct ${newDayNumber} at ${newTime}.`,
    };
  };

  const markAttendance = (
    attendedId: string,
    attendance: 'Present' | 'Absent',
  ) => {
    setState((prev) => ({
      ...prev,
      attended: prev.attended.map((item) =>
        item.id === attendedId
          ? {
              ...item,
              attendance,
              status: 'Completed',
            }
          : item,
      ),
    }));
  };

  const submitVerifiedReview = (input: {
    playerName: string;
    rating: number;
    comment: string;
    sessionLabel: string;
  }) => {
    const newRev: CoachReview = {
      id: `rev-${Date.now()}`,
      playerName: input.playerName.trim(),
      rating: input.rating,
      comment: `"${input.comment.replace(/^"|"$/g, '').trim()}"`,
      sessionLabel: input.sessionLabel,
      verifiedBooking: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const nextReviews = [newRev, ...prev.reviews];
      const avg =
        nextReviews.reduce((acc, r) => acc + r.rating, 0) / nextReviews.length;
      return {
        ...prev,
        reviews: nextReviews,
        profile: {
          ...prev.profile,
          rating: Number(avg.toFixed(1)),
        },
      };
    });
  };

  const respondToInvite = (
    inviteId: string,
    decision: 'ACCEPTED' | 'DECLINED',
  ) => {
    setState((prev) => ({
      ...prev,
      invites: prev.invites.map((inv) =>
        inv.id === inviteId ? { ...inv, status: decision } : inv,
      ),
    }));
  };

  const verifyEmailOtp = (
    email: string,
    otp: string,
  ): { ok: boolean; message: string } => {
    if (!email.includes('@')) {
      return { ok: false, message: 'Enter a valid email address.' };
    }
    if (!/^\d{4}$/.test(otp.trim())) {
      return { ok: false, message: 'Enter the 4-digit verification code.' };
    }
    setState((prev) => {
      const emailVerified = true;
      const allDone =
        prev.profile.tpVerified && emailVerified && prev.profile.nicSubmitted;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          email: email.trim(),
          emailVerified,
          verificationStatus: allDone ? 'VERIFIED' : 'PENDING',
        },
      };
    });
    return { ok: true, message: 'Email address verified.' };
  };

  const submitNicDocuments = (
    nicNumber: string,
    hasFront: boolean,
    hasBack: boolean,
  ): { ok: boolean; message: string } => {
    if (nicNumber.trim() && !isValidSriLankanNic(nicNumber)) {
      return {
        ok: false,
        message: 'NIC must be 9 digits + V/X or 12 digits (Sri Lankan NIC).',
      };
    }
    if (!hasFront || !hasBack) {
      return {
        ok: false,
        message: 'Please attach both front and back sides of your NIC.',
      };
    }
    setState((prev) => {
      const nicSubmitted = true;
      const allDone =
        prev.profile.tpVerified && prev.profile.emailVerified && nicSubmitted;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          nicNumber: nicNumber.trim() || '199412345678',
          nicSubmitted,
          verificationStatus: allDone ? 'VERIFIED' : 'PENDING',
        },
      };
    });
    return {
      ok: true,
      message: 'NIC documents uploaded to private S3 queue for Admin review.',
    };
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      profile: INITIAL_COACH_PROFILE,
      slots: INITIAL_AVAILABILITY_SLOTS,
      courses: INITIAL_GROUP_COURSES,
      sessions: INITIAL_SESSIONS,
      attended: INITIAL_ATTENDED_SESSIONS,
      reviews: INITIAL_REVIEWS,
      invites: INITIAL_CLUB_INVITES,
    });
  };

  return (
    <M2StateContext.Provider
      value={{
        ...state,
        globalSearchQuery,
        setGlobalSearchQuery,
        updateProfile,
        addSpecialization,
        addQualification,
        toggleSessionType,
        addDuration,
        addProfileTimeSlot,
        addAvailabilitySlot,
        approveRescheduleSlot,
        declineRescheduleSlot,
        proposeSlotReschedule,
        createGroupCourse,
        enrollInCourse,
        bookOneOnOneSession,
        rescheduleSession,
        markAttendance,
        submitVerifiedReview,
        respondToInvite,
        verifyEmailOtp,
        submitNicDocuments,
        resetDemoData,
      }}
    >
      {children}
    </M2StateContext.Provider>
  );
}
