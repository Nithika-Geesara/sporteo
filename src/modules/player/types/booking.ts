import type { SessionDuration } from "./coach";

export type SessionType = "1-on-1 Coaching" | "Small Group" | "Match Analysis";

export type BookingStatus =
  | "PENDING_COACH_CONFIRMATION"
  | "CONFIRMED"
  | "REJECTED"
  | "CANCELLED"
  | "COMPLETED";

export type PaymentStatus = "NOT_REQUIRED" | "PENDING" | "PAID" | "FAILED";

export interface PriceSnapshot {
  amount: number;
  currency: "LKR";
  durationMinutes: SessionDuration;
}

export interface CoachBooking {
  id: string;
  referenceCode: string;
  playerId: string;
  coachId: string;
  coachName: string;
  sport: string;
  sessionType: SessionType;
  durationMinutes: SessionDuration;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  playerNotes?: string;
  priceSnapshot: PriceSnapshot;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

/**
 * Payload sent from the Player booking form.
 * Intentionally excludes price so authoritative pricing is always resolved
 * from the coach's stored session packages on the backend / service layer.
 */
export interface CreateCoachBookingInput {
  playerId: string;
  coachId: string;
  sessionType: SessionType;
  durationMinutes: SessionDuration;
  scheduledDate: string;
  startTime: string;
  playerNotes?: string;
}

export interface TimeSlot {
  startTime: string;
  available: boolean;
  reason?: string;
}

/**
 * Contract for initiating checkout with M5 Centralized Payments.
 * Player never processes payments, commissions, or refunds locally.
 */
export interface M5CheckoutRequest {
  bookingId: string;
  referenceCode: string;
  playerId: string;
  coachId: string;
  serviceType: "COACH_BOOKING";
  amount: number;
  currency: "LKR";
}

export interface M5CheckoutInitiationResult {
  status: "INTEGRATION_PENDING" | "REDIRECT_REQUIRED";
  checkoutUrl?: string;
  message: string;
}
