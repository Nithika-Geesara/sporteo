import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import {
  getCoachBookingById,
  simulateM2CoachDecision,
} from "../../services/bookingService";
import { getCoachById } from "../../services/coachService";
import { initiateM5Checkout } from "../../services/paymentBoundaryService";
import type { CoachBooking, M5CheckoutInitiationResult } from "../../types/booking";
import type { Coach } from "../../types/coach";
import {
  formatDisplayDate,
  formatDuration,
  formatLKR,
  formatTime12Hour,
} from "../../utils/formatters";

function BookingConfirmation() {
  const { bookingId } = useParams<{ bookingId: string }>();

  const [booking, setBooking] = useState<CoachBooking | null>(null);
  const [coach, setCoach] = useState<Coach | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isInitiatingCheckout, setIsInitiatingCheckout] = useState(false);
  const [checkoutResult, setCheckoutResult] =
    useState<M5CheckoutInitiationResult | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadBooking() {
      if (!bookingId) {
        setError("Booking reference is missing.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const foundBooking = await getCoachBookingById(bookingId);
        if (isCancelled) return;

        if (!foundBooking) {
          setError(
            "Booking not found. Note: demo bookings are stored in your current browser session until the AWS backend is connected.",
          );
          return;
        }

        setBooking(foundBooking);

        const foundCoach = await getCoachById(foundBooking.coachId);
        if (!isCancelled) {
          setCoach(foundCoach);
        }
      } catch {
        if (!isCancelled) {
          setError("Unable to load booking details right now.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadBooking();

    return () => {
      isCancelled = true;
    };
  }, [bookingId]);

  const handleDemoDecision = (decision: "CONFIRMED" | "REJECTED") => {
    if (!booking) return;
    const updated = simulateM2CoachDecision(booking.id, decision);
    if (updated) {
      setBooking(updated);
      setCheckoutResult(null);
      setCheckoutError(null);
    }
  };

  const handleProceedToCheckout = async () => {
    if (!booking || booking.status !== "CONFIRMED") return;

    setIsInitiatingCheckout(true);
    setCheckoutError(null);
    setCheckoutResult(null);

    try {
      const result = await initiateM5Checkout(booking);
      if (result.status === "REDIRECT_REQUIRED" && result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      setCheckoutResult(result);
    } catch (err) {
      setCheckoutError(
        err instanceof Error
          ? err.message
          : "Unable to initiate M5 checkout right now.",
      );
    } finally {
      setIsInitiatingCheckout(false);
    }
  };

  if (isLoading) {
    return (
      <div className="booking-pending-page">
        <div className="coach-booking-state-card" role="status">
          <h2>Loading booking summary...</h2>
          <p>Checking current confirmation status.</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="booking-pending-page">
        <div className="coach-booking-state-card error" role="alert">
          <h2>Booking Not Found</h2>
          <p>{error ?? "We could not locate that booking."}</p>
          <div className="coach-booking-state-actions">
            <Link to="/player/coaches" className="player-outline-button">
              <ArrowLeft size={14} /> Find Coaches
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isPending = booking.status === "PENDING_COACH_CONFIRMATION";
  const isConfirmed = booking.status === "CONFIRMED";
  const isRejected = booking.status === "REJECTED";

  return (
    <div className="booking-pending-page">
      <div className="booking-pending-topbar">
        <Link to="/player/coaches" className="booking-pending-back">
          <ArrowLeft size={15} />
          Back to Find Coaches
        </Link>
      </div>

      <div className="booking-pending-grid">
        {/* Main Booking Summary */}
        <section className="booking-pending-card">
          <div className="booking-pending-heading">
            <div
              className="booking-pending-icon"
              style={
                isConfirmed
                  ? {
                      borderColor: "rgba(16, 185, 129, 0.35)",
                      background: "rgba(16, 185, 129, 0.12)",
                      color: "#34d399",
                    }
                  : isRejected
                    ? {
                        borderColor: "rgba(239, 68, 68, 0.35)",
                        background: "rgba(239, 68, 68, 0.12)",
                        color: "#f87171",
                      }
                    : undefined
              }
            >
              {isConfirmed ? (
                <CheckCircle2 size={24} />
              ) : isRejected ? (
                <XCircle size={24} />
              ) : (
                <Clock3 size={24} />
              )}
            </div>

            <div>
              <h1>
                {isConfirmed
                  ? "Coach Confirmed Your Session"
                  : isRejected
                    ? "Booking Request Declined"
                    : "Booking Request Submitted"}
              </h1>
              <p>
                {isConfirmed
                  ? "Your coach accepted this session. You can now proceed to M5 Centralized Payments checkout."
                  : isRejected
                    ? "The coach is unable to accept this slot. Please browse other coaches or request another time."
                    : "Your booking request is awaiting coach confirmation via the M2 Coaching module."}
              </p>
            </div>
          </div>

          <div
            className={`booking-pending-status ${isConfirmed ? "confirmed" : ""}`}
            style={
              isRejected
                ? {
                    borderColor: "rgba(239, 68, 68, 0.35)",
                    background: "rgba(239, 68, 68, 0.1)",
                    color: "#fca5a5",
                  }
                : undefined
            }
            role="status"
          >
            {isConfirmed ? (
              <>
                <ShieldCheck size={16} />
                Coach Confirmed
              </>
            ) : isRejected ? (
              <>
                <XCircle size={16} />
                Status: {booking.status}
              </>
            ) : (
              <>
                <Clock3 size={16} />
                Pending Coach Confirmation ({booking.status})
              </>
            )}
          </div>

          <div className="booking-pending-details">
            <div className="booking-pending-detail">
              <span>Coach</span>
              <strong>{coach?.name ?? booking.coachName}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Sport</span>
              <strong>{booking.sport}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Session Type</span>
              <strong>{booking.sessionType}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Selected Duration</span>
              <strong>{formatDuration(booking.durationMinutes)}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Date</span>
              <strong>{formatDisplayDate(booking.scheduledDate)}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Time</span>
              <strong>
                {formatTime12Hour(booking.startTime)} –{" "}
                {formatTime12Hour(booking.endTime)}
              </strong>
            </div>
            <div className="booking-pending-detail">
              <span>Booking Status</span>
              <strong>{booking.status}</strong>
            </div>
            <div className="booking-pending-detail">
              <span>Payment Status</span>
              <strong>{booking.paymentStatus}</strong>
            </div>
            {booking.playerNotes && (
              <div className="booking-pending-detail">
                <span>Player Notes</span>
                <strong>{booking.playerNotes}</strong>
              </div>
            )}
          </div>

          <div className="booking-pending-reference">
            <span>BOOKING REFERENCE</span>
            <strong>{booking.referenceCode}</strong>
          </div>
        </section>

        {/* Payment Readiness & M5 Boundary */}
        <aside className="booking-pending-card booking-pending-payment-card">
          <h2>Payment &amp; Checkout</h2>
          <p>
            Payments are processed exclusively through the centralized Sporteo
            M5 Payments module after coach approval.
          </p>

          <div className="booking-pending-total">
            <span>Price Snapshot</span>
            <strong>{formatLKR(booking.priceSnapshot.amount)}</strong>
          </div>

          <button
            type="button"
            className="booking-pending-checkout"
            disabled={!isConfirmed || isInitiatingCheckout}
            onClick={handleProceedToCheckout}
          >
            {isInitiatingCheckout
              ? "Connecting to M5..."
              : isConfirmed
                ? "Proceed to M5 Checkout"
                : isRejected
                  ? "Checkout Unavailable"
                  : "Checkout Locked (Awaiting Coach)"}
          </button>

          <p className="booking-pending-note">
            {isPending
              ? "Checkout is automatically unlocked once the coach confirms your request."
              : isConfirmed
                ? "This button hands off the confirmed booking reference and price snapshot to M5."
                : "No payment is required for declined requests."}
          </p>

          {checkoutResult && (
            <div
              className="coach-booking-alert warning"
              role="status"
              style={{ marginTop: "14px", marginBottom: 0 }}
            >
              <AlertCircle size={16} />
              <span>{checkoutResult.message}</span>
            </div>
          )}

          {checkoutError && (
            <div
              className="coach-booking-alert error"
              role="alert"
              style={{ marginTop: "14px", marginBottom: 0 }}
            >
              <AlertCircle size={16} />
              <span>{checkoutError}</span>
            </div>
          )}

          {/* Demo-only simulator for M2 Coach decision */}
          <div className="booking-pending-demo-note">
            <strong>Demo Controls (M2 Boundary):</strong> Simulate the coach
            response until the M2 Coaching AppSync API is integrated.
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "10px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                onClick={() => handleDemoDecision("CONFIRMED")}
                disabled={isConfirmed}
                style={{
                  flex: 1,
                  padding: "7px 10px",
                  borderRadius: "8px",
                  border: "1px solid #10b981",
                  background: isConfirmed
                    ? "rgba(16, 185, 129, 0.2)"
                    : "transparent",
                  color: "#6ee7b7",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: isConfirmed ? "default" : "pointer",
                }}
              >
                Simulate Confirm
              </button>
              <button
                type="button"
                onClick={() => handleDemoDecision("REJECTED")}
                disabled={isRejected}
                style={{
                  flex: 1,
                  padding: "7px 10px",
                  borderRadius: "8px",
                  border: "1px solid #ef4444",
                  background: isRejected
                    ? "rgba(239, 68, 68, 0.2)"
                    : "transparent",
                  color: "#fca5a5",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: isRejected ? "default" : "pointer",
                }}
              >
                Simulate Reject
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default BookingConfirmation;
