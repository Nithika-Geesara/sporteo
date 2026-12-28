import type {
  CoachBooking,
  M5CheckoutInitiationResult,
  M5CheckoutRequest,
} from "../types/booking";

/**
 * Integration boundary with M5 — Centralized Payments, Commissions, Refunds & Reporting.
 *
 * Player MUST NOT implement payment gateway processing, commissions, refunds,
 * payouts, payment methods, or financial reporting directly.
 *
 * When M5 exposes its checkout initiation API / route, update this adapter to
 * call the backend endpoint and redirect to the returned checkout URL.
 */
export async function initiateM5Checkout(
  booking: CoachBooking,
): Promise<M5CheckoutInitiationResult> {
  if (booking.status !== "CONFIRMED") {
    throw new Error(
      "Checkout can only be initiated after the coach confirms the booking.",
    );
  }

  const requestPayload: M5CheckoutRequest = {
    bookingId: booking.id,
    referenceCode: booking.referenceCode,
    playerId: booking.playerId,
    coachId: booking.coachId,
    serviceType: "COACH_BOOKING",
    amount: booking.priceSnapshot.amount,
    currency: booking.priceSnapshot.currency,
  };

  // No M5 checkout endpoint is wired yet in amplify/data/resource.ts.
  // Surface a truthful integration-boundary status instead of faking payment success.
  void requestPayload;

  return {
    status: "INTEGRATION_PENDING",
    message:
      "M5 Centralized Payments checkout endpoint is not connected yet. Your booking is confirmed and ready to hand off to M5 once available.",
  };
}
