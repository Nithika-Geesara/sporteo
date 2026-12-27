import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  Video,
} from "lucide-react";

import { getAvailableSlots, createCoachBooking } from "../../services/bookingService";
import { getCoachById } from "../../services/coachService";
import type { SessionType, TimeSlot } from "../../types/booking";
import type { Coach, SessionDuration } from "../../types/coach";
import {
  calculateEndTime,
  findSessionPackage,
  formatDisplayDate,
  formatDuration,
  formatLKR,
  formatTime12Hour,
  getInitials,
  getStartingPackage,
  toISODateLocal,
} from "../../utils/formatters";

const SESSION_TYPES: { value: SessionType; label: string; icon: typeof UserRound }[] = [
  { value: "1-on-1 Coaching", label: "1-on-1 Coaching", icon: UserRound },
  { value: "Small Group", label: "Small Group", icon: Users },
  { value: "Match Analysis", label: "Match Analysis", icon: Video },
];

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Placeholder until Cognito player identity is wired into the player portal.
const DEMO_PLAYER_ID = "demo-player-1";

function getMonthGrid(year: number, monthIndex: number): (number | null)[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [];

  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }
  return cells;
}

function CoachBooking() {
  const { coachId } = useParams<{ coachId: string }>();
  const navigate = useNavigate();

  const [today] = useState(() => new Date());
  const todayISO = useMemo(() => toISODateLocal(today), [today]);

  const [coach, setCoach] = useState<Coach | null>(null);
  const [isLoadingCoach, setIsLoadingCoach] = useState(true);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [coachRetry, setCoachRetry] = useState(0);

  const [sessionType, setSessionType] = useState<SessionType>("1-on-1 Coaching");
  const [selectedDuration, setSelectedDuration] =
    useState<SessionDuration | null>(null);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(todayISO);

  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [selectedStartTime, setSelectedStartTime] = useState<string | null>(null);

  const [playerNotes, setPlayerNotes] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load coach details
  useEffect(() => {
    let isCancelled = false;

    async function loadCoach() {
      if (!coachId) {
        setCoach(null);
        setCoachError("No coach was specified for booking.");
        setIsLoadingCoach(false);
        return;
      }

      setIsLoadingCoach(true);
      setCoachError(null);

      try {
        const result = await getCoachById(coachId);
        if (isCancelled) return;

        if (!result) {
          setCoach(null);
          setCoachError("We could not find this coach in the directory.");
          return;
        }

        setCoach(result);
        const sortedPackages = result.sessionPackages
          .slice()
          .sort((a, b) => a.durationMinutes - b.durationMinutes);
        setSelectedDuration(
          sortedPackages.length > 0 ? sortedPackages[0].durationMinutes : null,
        );
      } catch {
        if (!isCancelled) {
          setCoachError("Unable to load coach details. Please try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingCoach(false);
        }
      }
    }

    void loadCoach();

    return () => {
      isCancelled = true;
    };
  }, [coachId, coachRetry]);

  // Load available time slots whenever coach, date, or duration changes
  useEffect(() => {
    let isCancelled = false;

    async function loadSlots() {
      if (!coach || !selectedDate || !selectedDuration) {
        setSlots([]);
        setSelectedStartTime(null);
        return;
      }

      setIsLoadingSlots(true);
      setSlotsError(null);
      setSelectedStartTime(null);

      try {
        const available = await getAvailableSlots(
          coach.id,
          selectedDate,
          selectedDuration,
        );
        if (!isCancelled) {
          setSlots(available);
        }
      } catch {
        if (!isCancelled) {
          setSlotsError("Unable to load available time slots for this date.");
          setSlots([]);
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingSlots(false);
        }
      }
    }

    void loadSlots();

    return () => {
      isCancelled = true;
    };
  }, [coach, selectedDate, selectedDuration]);

  const sortedPackages = useMemo(
    () =>
      coach
        ? coach.sessionPackages
            .slice()
            .sort((a, b) => a.durationMinutes - b.durationMinutes)
        : [],
    [coach],
  );

  const selectedPackage = useMemo(
    () =>
      coach && selectedDuration
        ? findSessionPackage(coach.sessionPackages, selectedDuration)
        : null,
    [coach, selectedDuration],
  );

  const startingPackage = useMemo(
    () => (coach ? getStartingPackage(coach.sessionPackages) : null),
    [coach],
  );

  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    [viewYear, viewMonth],
  );

  const calendarCells = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  const isPrevMonthDisabled =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth());

  const handlePrevMonth = () => {
    if (isPrevMonthDisabled) return;
    if (viewMonth === 0) {
      setViewYear((prev) => prev - 1);
      setViewMonth(11);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((prev) => prev + 1);
      setViewMonth(0);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const selectedSlotObject = useMemo(
    () => slots.find((slot) => slot.startTime === selectedStartTime) ?? null,
    [slots, selectedStartTime],
  );

  const isFormValid =
    Boolean(coach) &&
    Boolean(selectedPackage) &&
    Boolean(selectedDate) &&
    Boolean(selectedSlotObject?.available);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (!coach) {
      setSubmitError("Coach information is missing.");
      return;
    }

    if (!selectedPackage) {
      setSubmitError("Please select an available session package.");
      return;
    }

    if (!selectedDate || selectedDate < todayISO) {
      setSubmitError("Please choose a valid upcoming date.");
      return;
    }

    if (!selectedSlotObject || !selectedSlotObject.available) {
      setSubmitError("Please select an available time slot.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Price is intentionally NOT sent from the client.
      // createCoachBooking resolves authoritative fixed pricing from coach data.
      const createdBooking = await createCoachBooking({
        playerId: DEMO_PLAYER_ID,
        coachId: coach.id,
        sessionType,
        durationMinutes: selectedPackage.durationMinutes,
        scheduledDate: selectedDate,
        startTime: selectedSlotObject.startTime,
        playerNotes,
      });

      navigate(`/player/coaches/bookings/${createdBooking.id}`);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit your booking request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingCoach) {
    return (
      <div className="coach-booking-page">
        <div className="coach-booking-state-card" role="status">
          <h2>Loading coach details...</h2>
          <p>Preparing available session packages and time slots.</p>
        </div>
      </div>
    );
  }

  if (coachError || !coach) {
    return (
      <div className="coach-booking-page">
        <div className="coach-booking-state-card error" role="alert">
          <h2>Coach Unavailable</h2>
          <p>{coachError ?? "The requested coach could not be loaded."}</p>
          <div className="coach-booking-state-actions">
            <Link to="/player/coaches" className="player-outline-button">
              <ArrowLeft size={14} /> Back to Find Coaches
            </Link>
            <button
              type="button"
              className="coach-booking-retry-btn"
              onClick={() => setCoachRetry((count) => count + 1)}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="coach-booking-page">
      <div className="coach-booking-topbar">
        <Link to="/player/coaches" className="coach-booking-back-link">
          <ArrowLeft size={15} />
          Back to Find Coaches
        </Link>
      </div>

      {/* Coach Profile Header */}
      <section className="coach-booking-header-card">
        <div className="coach-booking-coach-info">
          <div className="coach-booking-avatar">
            {coach.imageUrl ? (
              <img src={coach.imageUrl} alt={`${coach.name} profile`} />
            ) : (
              <span>{getInitials(coach.name)}</span>
            )}
          </div>

          <div>
            <div className="coach-booking-name-row">
              <h1>{coach.name}</h1>
              {coach.verified && (
                <span className="coach-booking-verified-badge">
                  <ShieldCheck size={12} /> Verified
                </span>
              )}
            </div>

            <p className="coach-booking-sport">{coach.sport} Coach</p>

            <div className="coach-booking-meta">
              <span>
                <Star size={13} fill="currentColor" className="star-icon" />
                {coach.rating.toFixed(1)} rating
              </span>
              <span>
                <MapPin size={13} />
                {coach.location} ({coach.distanceKm.toFixed(1)} km)
              </span>
              <span>{coach.experience} yrs experience</span>
            </div>
          </div>
        </div>

        <div className="coach-booking-rate-pill">
          <span>Starting Package</span>
          <strong>
            {startingPackage
              ? formatLKR(startingPackage.price)
              : "Unavailable"}
          </strong>
        </div>
      </section>

      <form className="coach-booking-grid" onSubmit={handleSubmit} noValidate>
        {/* Left Selection Flow */}
        <div className="coach-booking-left">
          {/* Session Type */}
          <section className="coach-booking-card">
            <div className="coach-booking-card-heading">
              <h2>1. Session Type</h2>
              <p>Choose the format that fits your training goal.</p>
            </div>

            <div className="coach-booking-type-grid">
              {SESSION_TYPES.map((option) => {
                const Icon = option.icon;
                const isSelected = sessionType === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`coach-booking-option-card ${isSelected ? "selected" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => setSessionType(option.value)}
                  >
                    <Icon size={18} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Session Package / Duration */}
          <section className="coach-booking-card">
            <div className="coach-booking-card-heading">
              <h2>2. Session Package</h2>
              <p>
                Only fixed packages offered by {coach.name} are shown. Prices are
                set directly by the coach.
              </p>
            </div>

            {sortedPackages.length === 0 ? (
              <div className="coach-booking-alert warning" role="alert">
                <AlertCircle size={16} />
                <span>
                  This coach currently has no available session packages to book.
                </span>
              </div>
            ) : (
              <div className="coach-booking-duration-grid">
                {sortedPackages.map((pkg) => {
                  const isSelected = selectedDuration === pkg.durationMinutes;

                  return (
                    <button
                      key={pkg.durationMinutes}
                      type="button"
                      className={`coach-booking-duration-btn ${isSelected ? "selected" : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedDuration(pkg.durationMinutes);
                        setSubmitError(null);
                      }}
                      style={{
                        flexDirection: "column",
                        gap: "4px",
                        padding: "12px 10px",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <Clock3 size={13} />
                        {formatDuration(pkg.durationMinutes)}
                      </span>
                      <strong
                        style={{
                          fontSize: "12px",
                          color: isSelected ? "#34d399" : "#f3f7ff",
                        }}
                      >
                        {formatLKR(pkg.price)}
                      </strong>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Date Picker */}
          <section className="coach-booking-card">
            <div className="coach-booking-calendar-header">
              <div>
                <h2>3. Select Date</h2>
                <p>Pick an upcoming day for your training session.</p>
              </div>

              <div className="coach-booking-month-nav">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={isPrevMonthDisabled}
                  onClick={handlePrevMonth}
                >
                  <ChevronLeft size={16} />
                </button>
                <span>{monthLabel}</span>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={handleNextMonth}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="coach-calendar-weekdays" aria-hidden="true">
              {WEEKDAY_LABELS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="coach-calendar-grid" role="grid" aria-label="Booking calendar">
              {calendarCells.map((dayNumber, index) => {
                if (dayNumber === null) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="coach-calendar-empty"
                      aria-hidden="true"
                    />
                  );
                }

                const cellDate = new Date(viewYear, viewMonth, dayNumber);
                const cellISO = toISODateLocal(cellDate);
                const isPast = cellISO < todayISO;
                const isToday = cellISO === todayISO;
                const isSelected = cellISO === selectedDate;

                return (
                  <button
                    key={cellISO}
                    type="button"
                    disabled={isPast}
                    className={`coach-calendar-day ${isToday ? "today" : ""} ${isSelected ? "selected" : ""} ${isPast ? "past" : ""}`}
                    aria-label={formatDisplayDate(cellISO)}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedDate(cellISO);
                      setSubmitError(null);
                    }}
                  >
                    {dayNumber}
                  </button>
                );
              })}
            </div>

            <div className="coach-calendar-legend">
              <span>
                <i className="legend-dot available" /> Available
              </span>
              <span>
                <i className="legend-dot selected" /> Selected
              </span>
              <span>
                <i className="legend-dot unavailable" /> Past / Unavailable
              </span>
            </div>
          </section>

          {/* Time Slot Selection */}
          <section className="coach-booking-card">
            <div className="coach-booking-card-heading">
              <h2>4. Available Time Slots</h2>
              <p>
                Showing slots for {formatDisplayDate(selectedDate)}
                {selectedDuration
                  ? ` (${formatDuration(selectedDuration)})`
                  : ""}
                .
              </p>
            </div>

            {isLoadingSlots ? (
              <div className="coach-booking-slots-empty" role="status">
                Checking available slots...
              </div>
            ) : slotsError ? (
              <div className="coach-booking-alert error" role="alert">
                <AlertCircle size={16} />
                <span>{slotsError}</span>
              </div>
            ) : !selectedPackage ? (
              <div className="coach-booking-slots-empty">
                Select an available session package first.
              </div>
            ) : slots.length === 0 ? (
              <div className="coach-booking-slots-empty">
                <CalendarDays size={16} />
                No slots available for this date. Please choose another day.
              </div>
            ) : (
              <div className="coach-booking-slots-grid">
                {slots.map((slot) => {
                  const isSelected = selectedStartTime === slot.startTime;

                  return (
                    <button
                      key={slot.startTime}
                      type="button"
                      disabled={!slot.available}
                      title={slot.reason}
                      className={`coach-booking-slot-btn ${isSelected ? "selected" : ""} ${!slot.available ? "unavailable" : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedStartTime(slot.startTime);
                        setSubmitError(null);
                      }}
                    >
                      {formatTime12Hour(slot.startTime)}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Optional Notes */}
          <section className="coach-booking-card">
            <div className="coach-booking-card-heading">
              <h2>5. Notes for Coach (Optional)</h2>
              <p>Share specific skills, goals, or equipment preferences.</p>
            </div>

            <textarea
              id="player-booking-notes"
              aria-label="Notes for coach"
              rows={3}
              maxLength={400}
              value={playerNotes}
              onChange={(event) => setPlayerNotes(event.target.value)}
              placeholder="e.g., Looking to improve spin variations and match footwork..."
              style={{
                width: "100%",
                padding: "12px 14px",
                border: "1px solid #263246",
                borderRadius: "10px",
                background: "#090d16",
                color: "#f3f7ff",
                fontFamily: "inherit",
                fontSize: "12px",
                resize: "vertical",
                outline: "none",
              }}
            />
          </section>
        </div>

        {/* Right Sticky Summary */}
        <aside className="coach-booking-summary-card">
          <h2>Booking Summary</h2>
          <p className="coach-booking-summary-subtitle">
            Your request will be sent to {coach.name} for confirmation before
            M5 checkout is enabled.
          </p>

          <dl className="coach-booking-summary-list">
            <div>
              <dt>Coach</dt>
              <dd>{coach.name}</dd>
            </div>
            <div>
              <dt>Sport</dt>
              <dd>{coach.sport}</dd>
            </div>
            <div>
              <dt>Session Type</dt>
              <dd>{sessionType}</dd>
            </div>
            <div>
              <dt>Duration Package</dt>
              <dd className={selectedPackage ? "" : "muted"}>
                {selectedPackage
                  ? formatDuration(selectedPackage.durationMinutes)
                  : "Not selected"}
              </dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd className={selectedDate ? "" : "muted"}>
                {selectedDate ? formatDisplayDate(selectedDate) : "Not selected"}
              </dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd className={selectedStartTime && selectedPackage ? "" : "muted"}>
                {selectedStartTime && selectedPackage
                  ? `${formatTime12Hour(selectedStartTime)} – ${formatTime12Hour(
                      calculateEndTime(
                        selectedStartTime,
                        selectedPackage.durationMinutes,
                      ),
                    )}`
                  : "Select a slot"}
              </dd>
            </div>
          </dl>

          <div className="coach-booking-total-row">
            <span>Package Price</span>
            <strong>
              {selectedPackage ? formatLKR(selectedPackage.price) : "—"}
            </strong>
          </div>

          {!selectedPackage && (
            <div className="coach-booking-alert warning" role="alert">
              <AlertCircle size={15} />
              <span>Select a valid coach package to continue.</span>
            </div>
          )}

          {submitError && (
            <div className="coach-booking-alert error" role="alert">
              <AlertCircle size={15} />
              <span>{submitError}</span>
            </div>
          )}

          <button
            type="submit"
            className="coach-booking-submit-btn"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? "Submitting Request..." : "Request Booking"}
          </button>

          <p className="coach-booking-footnote">
            No payment is charged now. Final pricing is validated server-side
            using the coach&apos;s authoritative package price when confirmed.
          </p>
        </aside>
      </form>
    </div>
  );
}

export default CoachBooking;
