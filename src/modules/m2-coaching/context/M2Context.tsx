import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { EXTRA_DEMO_INVITE_LOGO, initialM2State } from '../data/mockCoachingData';
import type {
  AgeBracket,
  AttendanceStatus,
  ClubInvite,
  GroupCourse,
  M2State,
  SessionKind,
  SlotStatus,
} from '../types/coaching';
import { M2Context, type M2ContextValue } from './m2ContextObject';

const STORAGE_KEY = 'sporteo_m2_state_v1';

function loadInitialState(): M2State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialM2State;
    const parsed = JSON.parse(raw) as M2State;
    if (!parsed || !parsed.courses || !parsed.availabilityByWeek) return initialM2State;
    return parsed;
  } catch {
    return initialM2State;
  }
}

const nextSlotStatus: Record<SlotStatus, SlotStatus> = {
  free: 'pending',
  pending: 'booked',
  booked: 'free',
};

export function M2Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<M2State>(loadInitialState);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [state]);

  const setWeekKey = useCallback((weekKey: string) => {
    setState((prev) => ({ ...prev, weekKey }));
  }, []);

  const cycleSlotStatus = useCallback((dayId: string, slotId: string) => {
    setState((prev) => {
      const week = prev.availabilityByWeek[prev.weekKey] ?? [];
      const updatedWeek = week.map((day) => {
        if (day.id !== dayId) return day;
        return {
          ...day,
          slots: day.slots.map((slot) =>
            slot.id === slotId ? { ...slot, status: nextSlotStatus[slot.status] } : slot,
          ),
        };
      });
      return {
        ...prev,
        availabilityByWeek: {
          ...prev.availabilityByWeek,
          [prev.weekKey]: updatedWeek,
        },
      };
    });
  }, []);

  const addTimeSlot = useCallback((dayId: string, time: string) => {
    const clean = time.trim();
    if (!clean) return;
    setState((prev) => {
      const week = prev.availabilityByWeek[prev.weekKey] ?? [];
      const updatedWeek = week.map((day) => {
        if (day.id !== dayId) return day;
        if (day.slots.some((s) => s.time === clean)) return day;
        const nextSlots = [
          ...day.slots,
          { id: `${dayId}-${clean}-${Date.now()}`, time: clean, status: 'free' as SlotStatus },
        ].sort((a, b) => a.time.localeCompare(b.time));
        return { ...day, slots: nextSlots };
      });
      return {
        ...prev,
        availabilityByWeek: {
          ...prev.availabilityByWeek,
          [prev.weekKey]: updatedWeek,
        },
      };
    });
  }, []);

  const addCourse = useCallback(
    (input: {
      title: string;
      ageCategory: AgeBracket;
      venue: string;
      priceLkr: number;
      durationMinutes: number;
      capacity: number;
    }): GroupCourse => {
      const created: GroupCourse = {
        id: `course-${Date.now()}`,
        title: input.title.trim(),
        ageCategory: input.ageCategory,
        ageLabel: `Age: ${input.ageCategory} years`,
        venue: input.venue,
        durationMinutes: input.durationMinutes,
        priceLkr: input.priceLkr,
        enrolled: 0,
        capacity: input.capacity,
        sport: 'Cricket',
      };
      setState((prev) => ({ ...prev, courses: [created, ...prev.courses] }));
      return created;
    },
    [],
  );

  const incrementEnrollment = useCallback(
    (courseId: string): { ok: boolean; status: number; message: string } => {
      const target = state.courses.find((c) => c.id === courseId);
      if (!target) {
        return { ok: false, status: 404, message: 'Course not found' };
      }
      if (target.enrolled >= target.capacity) {
        return {
          ok: false,
          status: 409,
          message: `409 Conflict — ${target.title} is locked at ${target.capacity}/${target.capacity} capacity.`,
        };
      }
      setState((prev) => ({
        ...prev,
        courses: prev.courses.map((c) =>
          c.id === courseId && c.enrolled < c.capacity
            ? { ...c, enrolled: c.enrolled + 1 }
            : c,
        ),
      }));
      return {
        ok: true,
        status: 200,
        message: `Seat locked! Enrollment updated to ${target.enrolled + 1}/${target.capacity}.`,
      };
    },
    [state.courses],
  );

  const rescheduleSession = useCallback(
    (
      sessionId: string,
      nextDayNumber: string,
      nextDateLabel: string,
      nextTime: string,
    ): { ok: boolean; message: string } => {
      const conflict = state.sessions.find(
        (s) => s.id !== sessionId && s.dayNumber === nextDayNumber && s.time === nextTime,
      );
      if (conflict) {
        return {
          ok: false,
          message: `Conflict detected: "${conflict.title}" is already booked at ${nextTime} on ${nextDateLabel}.`,
        };
      }
      setState((prev) => ({
        ...prev,
        sessions: prev.sessions.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                dayNumber: nextDayNumber,
                dateLabel: nextDateLabel,
                time: nextTime,
                status: 'rescheduled',
              }
            : s,
        ),
      }));
      return {
        ok: true,
        message: `Rescheduled cleanly to ${nextDateLabel} at ${nextTime}.`,
      };
    },
    [state.sessions],
  );

  const updateAttendanceStatus = useCallback((recordId: string, status: AttendanceStatus) => {
    setState((prev) => ({
      ...prev,
      attendance: prev.attendance.map((r) => (r.id === recordId ? { ...r, status } : r)),
    }));
  }, []);

  const respondToInvite = useCallback((inviteId: string, status: 'accepted' | 'declined') => {
    setState((prev) => ({
      ...prev,
      invites: prev.invites.map((inv) => (inv.id === inviteId ? { ...inv, status } : inv)),
    }));
  }, []);

  const addDemoInvite = useCallback(() => {
    const newInvite: ClubInvite = {
      id: `inv-${Date.now()}`,
      clubName: 'Bloomfield Athletic Club',
      logo: EXTRA_DEMO_INVITE_LOGO,
      roleSummary: 'U-19 Academy • Bowling Consultant • Part Time',
      description:
        'Guide emerging fast bowlers with biomechanical video analysis and two weekly high-intensity net sessions in Colombo 07.',
      expiresInDays: 7,
      status: 'pending',
    };
    setState((prev) => ({ ...prev, invites: [newInvite, ...prev.invites] }));
  }, []);

  const updateSessionType = useCallback((kind: SessionKind) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, selectedSessionType: kind },
    }));
  }, []);

  const updateDuration = useCallback((duration: string) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, selectedDuration: duration },
    }));
  }, []);

  const addDuration = useCallback((duration: string) => {
    const clean = duration.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.profile.durations.includes(clean)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          durations: [...prev.profile.durations, clean],
          selectedDuration: clean,
        },
      };
    });
  }, []);

  const addSpecialization = useCallback((spec: string) => {
    const clean = spec.trim();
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
  }, []);

  const addQualification = useCallback((qual: string) => {
    const clean = qual.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        qualifications: [...prev.profile.qualifications, clean],
      },
    }));
  }, []);

  const addProfileTimeSlot = useCallback((slot: string) => {
    const clean = slot.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.profile.availableTimeSlots.includes(clean)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          availableTimeSlots: [...prev.profile.availableTimeSlots, clean].sort(),
        },
      };
    });
  }, []);

  const sendEmailOtp = useCallback((email: string): string => {
    const code = '4829';
    setState((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        email: email.trim(),
        otpSent: true,
        demoOtp: code,
      },
    }));
    return code;
  }, []);

  const verifyEmailOtp = useCallback(
    (code: string): boolean => {
      if (code.trim() !== state.verification.demoOtp) {
        return false;
      }
      setState((prev) => ({
        ...prev,
        verification: {
          ...prev.verification,
          emailStatus: 'verified',
        },
      }));
      return true;
    },
    [state.verification.demoOtp],
  );

  const setNicDocument = useCallback((side: 'front' | 'back', fileName: string) => {
    setState((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        nicFrontName: side === 'front' ? fileName : prev.verification.nicFrontName,
        nicBackName: side === 'back' ? fileName : prev.verification.nicBackName,
      },
    }));
  }, []);

  const submitNicDocuments = useCallback((simulateFail = false) => {
    setState((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        nicStatus: simulateFail ? 'unsuccessful' : 'verified',
        rejectionReason: simulateFail
          ? 'Document image was blurry or unreadable. Please re-upload clear front and back images.'
          : null,
      },
    }));
  }, []);

  const resetNicSubmission = useCallback(() => {
    setState((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        nicStatus: 'not_submitted',
        rejectionReason: null,
      },
    }));
  }, []);

  const resetAllDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(initialM2State);
  }, []);

  const verificationPercent = useMemo(() => {
    let completed = 0;
    if (state.verification.phoneStatus === 'verified') completed += 1;
    if (state.verification.emailStatus === 'verified') completed += 1;
    if (state.verification.nicStatus === 'verified') completed += 1;
    if (completed === 1) return 33;
    if (completed === 2) return 67;
    if (completed === 3) return 100;
    return 0;
  }, [state.verification]);

  const pendingInvitesCount = useMemo(
    () => state.invites.filter((i) => i.status === 'pending').length,
    [state.invites],
  );

  const value = useMemo<M2ContextValue>(
    () => ({
      state,
      searchQuery,
      setSearchQuery,
      setWeekKey,
      cycleSlotStatus,
      addTimeSlot,
      addCourse,
      incrementEnrollment,
      rescheduleSession,
      updateAttendanceStatus,
      respondToInvite,
      addDemoInvite,
      updateSessionType,
      updateDuration,
      addDuration,
      addSpecialization,
      addQualification,
      addProfileTimeSlot,
      sendEmailOtp,
      verifyEmailOtp,
      setNicDocument,
      submitNicDocuments,
      resetNicSubmission,
      verificationPercent,
      pendingInvitesCount,
      resetAllDemoData,
    }),
    [
      state,
      searchQuery,
      setWeekKey,
      cycleSlotStatus,
      addTimeSlot,
      addCourse,
      incrementEnrollment,
      rescheduleSession,
      updateAttendanceStatus,
      respondToInvite,
      addDemoInvite,
      updateSessionType,
      updateDuration,
      addDuration,
      addSpecialization,
      addQualification,
      addProfileTimeSlot,
      sendEmailOtp,
      verifyEmailOtp,
      setNicDocument,
      submitNicDocuments,
      resetNicSubmission,
      verificationPercent,
      pendingInvitesCount,
      resetAllDemoData,
    ],
  );

  return <M2Context.Provider value={value}>{children}</M2Context.Provider>;
}
