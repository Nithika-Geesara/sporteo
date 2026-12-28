import type {
  BookingStatus,
  CoachBooking,
  CreateCoachBookingInput,
  TimeSlot,
} from "../types/booking";
import type { SessionDuration } from "../types/coach";
import {
  calculateEndTime,
  findSessionPackage,
  toISODateLocal,
} from "../utils/formatters";
import { getCoachById } from "./coachService";

const SUPPORTED_DURATIONS: readonly SessionDuration[] = [60, 90, 120, 180];

/**
 * Standard daily start times offered across the mock schedule.
 * Real availability will come from the M2 Coaching schedule API in AWS.
 */
const BASE_START_TIMES: readonly string[] = [
  "07:00",
  "08:30",
  "10:00",
  "11:30",
  "14:00",
  "15:30",
  "17:00",
  "18:30",
];

/**
 * Deterministic mock persistence key for the current browser session so
 * refreshing `/player/coaches/bookings/:bookingId` works during demos.
 * NOTE: This is NOT a production database. In production, bookings are
 * persisted in DynamoDB via AWS AppSync GraphQL + Lambda.
 */
const DEMO_BOOKINGS_STORAGE_KEY = "sporteo_demo_coach_bookings_v1";

/**
 * Replaceable service contract for future AWS AppSync + DynamoDB integration.
 */
export interface CoachBookingService {
  getAvailableSlots(
    coachId: string,
    date: string,
    durationMinutes: SessionDuration,
  ): Promise<TimeSlot[]>;
  createBooking(input: CreateCoachBookingInput): Promise<CoachBooking>;
  getBookingById(bookingId: string): Promise<CoachBooking | null>;
  getPlayerBookings(playerId: string): Promise<CoachBooking[]>;
}

const memoryBookings = new Map<string, CoachBooking>();

function hydrateDemoBookings(): CoachBooking[] {
  try {
    const raw = window.sessionStorage.getItem(DEMO_BOOKINGS_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed as CoachBooking[];
  } catch {
    return [];
  }
}

function persistDemoBookings(): void {
  try {
    const list = Array.from(memoryBookings.values());
    window.sessionStorage.setItem(
      DEMO_BOOKINGS_STORAGE_KEY,
      JSON.stringify(list),
    );
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

function ensureHydrated(): void {
  if (memoryBookings.size > 0) return;

  for (const booking of hydrateDemoBookings()) {
    memoryBookings.set(booking.id, booking);
  }
}

function toMinutes(time24: string): number {
  const [hours, minutes] = time24.split(":").map(Number);
  return hours * 60 + minutes;
}

function rangesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string,
): boolean {
  const a0 = toMinutes(startA);
  const a1 = toMinutes(endA);
  const b0 = toMinutes(startB);
  const b1 = toMinutes(endB);
  return a0 < b1 && b0 < a1;
}

function isBlockingStatus(status: BookingStatus): boolean {
  return status === "PENDING_COACH_CONFIRMATION" || status === "CONFIRMED";
}

function isPastDate(isoDate: string): boolean {
  const today = toISODateLocal(new Date());
  return isoDate < today;
}

function isValidISODate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

/**
 * Deterministic mock blocked slot rule so the UI visibly distinguishes
 * unavailable slots even before any booking is created.
 */
function isMockCoachUnavailable(
  coachId: string,
  isoDate: string,
  startTime: string,
): boolean {
  const seed = `${coachId}:${isoDate}:${startTime}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 97;
  }
  return hash % 7 === 0;
}

function generateBookingReference(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `SPT-C-${randomDigits}`;
}

function generateBookingId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `bk-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function findOverlappingBooking(
  coachId: string,
  scheduledDate: string,
  startTime: string,
  endTime: string,
): CoachBooking | undefined {
  ensureHydrated();

  for (const booking of memoryBookings.values()) {
    if (
      booking.coachId === coachId &&
      booking.scheduledDate === scheduledDate &&
      isBlockingStatus(booking.status) &&
      rangesOverlap(startTime, endTime, booking.startTime, booking.endTime)
    ) {
      return booking;
    }
  }

  return undefined;
}

export const mockBookingService: CoachBookingService = {
  async getAvailableSlots(coachId, date, durationMinutes) {
    if (!isValidISODate(date) || isPastDate(date)) {
      return [];
    }

    const coach = await getCoachById(coachId);
    if (!coach) {
      throw new Error("Selected coach could not be found.");
    }

    const pkg = findSessionPackage(coach.sessionPackages, durationMinutes);
    if (!pkg) {
      return [];
    }

    return BASE_START_TIMES.map((startTime) => {
      const endTime = calculateEndTime(startTime, durationMinutes);

      // Prevent sessions running past 21:00.
      if (toMinutes(endTime) > 21 * 60) {
        return {
          startTime,
          available: false,
          reason: "Exceeds daily coaching hours",
        };
      }

      if (findOverlappingBooking(coachId, date, startTime, endTime)) {
        return {
          startTime,
          available: false,
          reason: "Already requested or booked",
        };
      }

      if (isMockCoachUnavailable(coachId, date, startTime)) {
        return {
          startTime,
          available: false,
          reason: "Coach unavailable",
        };
      }

      return { startTime, available: true };
    });
  },

  async createBooking(input) {
    if (!SUPPORTED_DURATIONS.includes(input.durationMinutes)) {
      throw new Error("Selected session duration is not supported.");
    }

    if (!isValidISODate(input.scheduledDate)) {
      throw new Error("Please select a valid booking date.");
    }

    if (isPastDate(input.scheduledDate)) {
      throw new Error("Booking date cannot be in the past.");
    }

    if (!BASE_START_TIMES.includes(input.startTime)) {
      throw new Error("Please select a valid time slot.");
    }

    const coach = await getCoachById(input.coachId);
    if (!coach) {
      throw new Error("Coach not found. Please select a valid coach.");
    }

    // Authoritative price lookup from the coach's defined fixed packages.
    const selectedPackage = findSessionPackage(
      coach.sessionPackages,
      input.durationMinutes,
    );
    if (!selectedPackage) {
      throw new Error(
        "The selected duration package is not offered by this coach.",
      );
    }

    const endTime = calculateEndTime(input.startTime, input.durationMinutes);
    if (toMinutes(endTime) > 21 * 60) {
      throw new Error(
        "Selected slot and duration extend past daily coaching hours.",
      );
    }

    if (
      isMockCoachUnavailable(coach.id, input.scheduledDate, input.startTime)
    ) {
      throw new Error("This time slot is unavailable for the selected coach.");
    }

    const conflict = findOverlappingBooking(
      coach.id,
      input.scheduledDate,
      input.startTime,
      endTime,
    );
    if (conflict) {
      throw new Error(
        "This time slot overlaps an existing booking request for this coach.",
      );
    }

    const now = new Date().toISOString();
    const trimmedNotes = input.playerNotes?.trim();

    const booking: CoachBooking = {
      id: generateBookingId(),
      referenceCode: generateBookingReference(),
      playerId: input.playerId,
      coachId: coach.id,
      coachName: coach.name,
      sport: coach.sport,
      sessionType: input.sessionType,
      durationMinutes: selectedPackage.durationMinutes,
      scheduledDate: input.scheduledDate,
      startTime: input.startTime,
      endTime,
      playerNotes: trimmedNotes ? trimmedNotes : undefined,
      priceSnapshot: {
        amount: selectedPackage.price,
        currency: selectedPackage.currency,
        durationMinutes: selectedPackage.durationMinutes,
      },
      status: "PENDING_COACH_CONFIRMATION",
      paymentStatus: "NOT_REQUIRED",
      createdAt: now,
      updatedAt: now,
    };

    ensureHydrated();
    memoryBookings.set(booking.id, booking);
    persistDemoBookings();

    return booking;
  },

  async getBookingById(bookingId) {
    ensureHydrated();
    return memoryBookings.get(bookingId) ?? null;
  },

  async getPlayerBookings(playerId) {
    ensureHydrated();
    return Array.from(memoryBookings.values())
      .filter((booking) => booking.playerId === playerId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
};

/**
 * Convenience exports matching coachService.ts style.
 */
export function getAvailableSlots(
  coachId: string,
  date: string,
  durationMinutes: SessionDuration,
): Promise<TimeSlot[]> {
  return mockBookingService.getAvailableSlots(coachId, date, durationMinutes);
}

export function createCoachBooking(
  input: CreateCoachBookingInput,
): Promise<CoachBooking> {
  return mockBookingService.createBooking(input);
}

export function getCoachBookingById(
  bookingId: string,
): Promise<CoachBooking | null> {
  return mockBookingService.getBookingById(bookingId);
}

/**
 * DEMO ONLY: Simulates M2 Coaching module accepting or rejecting a booking
 * so reviewers can test the status transitions and M5 checkout gate locally.
 * Remove once M2 AppSync mutations are wired in.
 */
export function simulateM2CoachDecision(
  bookingId: string,
  decision: "CONFIRMED" | "REJECTED",
): CoachBooking | null {
  ensureHydrated();
  const existing = memoryBookings.get(bookingId);
  if (!existing) return null;

  const updated: CoachBooking = {
    ...existing,
    status: decision,
    paymentStatus: decision === "CONFIRMED" ? "PENDING" : "NOT_REQUIRED",
    updatedAt: new Date().toISOString(),
  };

  memoryBookings.set(bookingId, updated);
  persistDemoBookings();
  return updated;
}
