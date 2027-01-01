import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { CloseIcon } from '../components/icons';
import { useVenueOperations } from '../context/venue-operations-context';
import { buildCalendarSlotKey } from '../data/mock-venue-dashboard';
import {
  CALENDAR_DAYS,
  CALENDAR_MONTHS,
  CALENDAR_TIME_SLOTS,
  CALENDAR_WEEKS,
} from '../types/venue-dashboard';
import type {
  ApprovalRequest,
  CalendarDay,
  CalendarMonth,
  CalendarSlotId,
  CalendarWeek,
} from '../types/venue-dashboard';

interface SelectedSlotTarget {
  month: CalendarMonth;
  week: CalendarWeek;
  day: CalendarDay;
  slotId: CalendarSlotId;
  slotLabel: string;
  slotKey: string;
}

export function BookingCalendarPage() {
  const {
    approvals,
    venues,
    calendarBookings,
    approveBooking,
    rejectBooking,
    reserveSlotManually,
    releaseSlot,
    notify,
  } = useVenueOperations();

  const [selectedMonth, setSelectedMonth] = useState<CalendarMonth>('JAN');
  const [selectedWeek, setSelectedWeek] = useState<CalendarWeek>(1);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlotTarget | null>(null);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [manualGuestName, setManualGuestName] = useState('');
  const [manualVenueName, setManualVenueName] = useState(
    venues[0]?.name ?? 'Badminton Court A',
  );

  const pendingApprovals = useMemo(
    () => approvals.filter((item) => item.status === 'pending'),
    [approvals],
  );

  const pendingBySlotKey = useMemo(() => {
    const map: Record<string, ApprovalRequest[]> = {};
    for (const req of pendingApprovals) {
      const key = buildCalendarSlotKey(req.month, req.week, req.day, req.slotId);
      if (!map[key]) map[key] = [];
      map[key].push(req);
    }
    return map;
  }, [pendingApprovals]);

  const activeBooking = selectedSlot
    ? calendarBookings[selectedSlot.slotKey] ?? null
    : null;

  const matchingPendingForSelectedSlot = selectedSlot
    ? pendingBySlotKey[selectedSlot.slotKey] ?? []
    : [];

  const handleManualReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !manualGuestName.trim()) return;

    reserveSlotManually({
      month: selectedSlot.month,
      week: selectedSlot.week,
      day: selectedSlot.day,
      slotId: selectedSlot.slotId,
      venueName: manualVenueName,
      bookedBy: manualGuestName.trim(),
    });

    setManualGuestName('');
    setSelectedSlot(null);
  };

  return (
    <div className="sporteo-dashboard-stack">
      <div className="sporteo-header-card">
        <h1 className="sporteo-header-title">Booking Calendar</h1>
      </div>

      <div className="sporteo-cal-alert-bar">
        <div className="sporteo-cal-alert-left">
          <button
            type="button"
            onClick={() => setShowPendingModal(true)}
            className="sporteo-cal-pending-pill"
          >
            <span className="sporteo-cal-pending-dot" aria-hidden="true" />
            <span>{pendingApprovals.length} Booking PENDING</span>
          </button>

          <p className="sporteo-cal-alert-note">
            Email and identity verification are required to unlock restricted actions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => notify('Verification checklist is up to date')}
          className="sporteo-btn-verify-pill"
        >
          Complete verification
        </button>
      </div>

      <section
        className="sporteo-cal-manager-card"
        aria-label="Weekly Slot and Conflict Manager"
      >
        <div className="sporteo-cal-manager-left">
          <h2 className="sporteo-cal-manager-title">Weekly Slot &amp; Conflict Manager</h2>
          <p className="sporteo-cal-manager-sub">
            manage time slots and venue reservations
          </p>

          <div className="sporteo-cal-weeks-row" role="tablist" aria-label="Select week">
            {CALENDAR_WEEKS.map((weekNum) => {
              const isActive = selectedWeek === weekNum;
              return (
                <button
                  key={weekNum}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedWeek(weekNum)}
                  className={`sporteo-cal-week-btn ${
                    isActive ? 'sporteo-cal-week-btn--active' : ''
                  }`}
                >
                  week {weekNum}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sporteo-cal-month-col">
          <label htmlFor="m3-month-select" className="sporteo-cal-month-label">
            Month
          </label>
          <select
            id="m3-month-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value as CalendarMonth)}
            className="sporteo-cal-month-select"
            aria-label="Select month"
          >
            {CALENDAR_MONTHS.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="sporteo-cal-grid-section" aria-label="Weekly Booking Slots">
        <div className="sporteo-cal-grid-scroll">
          <div className="sporteo-cal-grid">
            <div className="sporteo-cal-corner" />
            {CALENDAR_DAYS.map((day) => (
              <div key={day} className="sporteo-cal-day-header">
                {day}
              </div>
            ))}

            {CALENDAR_TIME_SLOTS.map((slot) => (
              <div key={slot.id} className="sporteo-cal-row-contents">
                <div className="sporteo-cal-time-label">{slot.label}</div>

                {CALENDAR_DAYS.map((day) => {
                  const slotKey = buildCalendarSlotKey(
                    selectedMonth,
                    selectedWeek,
                    day,
                    slot.id,
                  );
                  const booking = calendarBookings[slotKey];
                  const isBooked = Boolean(booking);
                  const pendingCountHere = pendingBySlotKey[slotKey]?.length ?? 0;

                  const tooltipText = isBooked
                    ? `BOOKED: ${booking.venueName} (${booking.bookedBy})`
                    : pendingCountHere > 0
                      ? `AVAILABLE (${pendingCountHere} pending approval request)`
                      : `AVAILABLE — ${selectedMonth} Week ${selectedWeek} ${day} ${slot.label}`;

                  return (
                    <button
                      key={slotKey}
                      type="button"
                      title={tooltipText}
                      aria-label={tooltipText}
                      onClick={() =>
                        setSelectedSlot({
                          month: selectedMonth,
                          week: selectedWeek,
                          day,
                          slotId: slot.id,
                          slotLabel: slot.label,
                          slotKey,
                        })
                      }
                      className={`sporteo-cal-slot ${
                        isBooked
                          ? 'sporteo-cal-slot--booked'
                          : 'sporteo-cal-slot--available'
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="sporteo-cal-legend">
          <span className="sporteo-cal-legend-pill sporteo-cal-legend-pill--booked">
            BOOKED
          </span>
          <span className="sporteo-cal-legend-pill sporteo-cal-legend-pill--available">
            AVAILABLE
          </span>
        </div>
      </section>

      {showPendingModal && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cal-pending-modal-title"
          onClick={() => setShowPendingModal(false)}
        >
          <div className="sporteo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sporteo-modal-header">
              <div>
                <h3 id="cal-pending-modal-title" className="sporteo-modal-title">
                  Pending Booking Approvals ({pendingApprovals.length})
                </h3>
                <p className="sporteo-modal-sub">
                  Approving a booking immediately reserves its slot on the calendar
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPendingModal(false)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close pending bookings modal"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            <div className="sporteo-modal-list">
              {pendingApprovals.length === 0 ? (
                <div className="sporteo-empty-box">
                  <p className="sporteo-empty-title">All booking requests processed</p>
                  <p className="sporteo-empty-sub">
                    There are no pending approvals left.
                  </p>
                </div>
              ) : (
                pendingApprovals.map((item) => {
                  const key = buildCalendarSlotKey(
                    item.month,
                    item.week,
                    item.day,
                    item.slotId,
                  );
                  const hasConflict = Boolean(calendarBookings[key]);

                  return (
                    <div key={item.id} className="sporteo-modal-row">
                      <div>
                        <div className="sporteo-modal-row-head">
                          <span className="sporteo-modal-row-name">
                            {item.requesterName}
                          </span>
                          {hasConflict && (
                            <span className="sporteo-badge sporteo-badge--rejected">
                              Conflict
                            </span>
                          )}
                        </div>
                        <p className="sporteo-modal-sub">
                          {item.venueName} • {item.month} Week {item.week} ({item.day}) •{' '}
                          {item.timeRange}
                        </p>
                      </div>

                      <div className="sporteo-modal-row-actions">
                        <button
                          type="button"
                          onClick={() => {
                            approveBooking(item.id);
                            setSelectedMonth(item.month);
                            setSelectedWeek(item.week);
                          }}
                          className="sporteo-btn-approve"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => rejectBooking(item.id)}
                          className="sporteo-btn-reject"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {selectedSlot && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cal-slot-modal-title"
          onClick={() => setSelectedSlot(null)}
        >
          <div
            className="sporteo-modal sporteo-modal--sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sporteo-modal-header">
              <div>
                <h3 id="cal-slot-modal-title" className="sporteo-modal-title">
                  {selectedSlot.month} • Week {selectedSlot.week} • {selectedSlot.day}
                </h3>
                <p className="sporteo-modal-sub">Time slot: {selectedSlot.slotLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close slot details"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            {activeBooking ? (
              <div className="sporteo-form">
                <div className="sporteo-modal-row">
                  <div>
                    <div className="sporteo-modal-row-head">
                      <span className="sporteo-modal-row-name">
                        {activeBooking.bookedBy}
                      </span>
                      <span className="sporteo-badge sporteo-badge--approved">
                        BOOKED
                      </span>
                    </div>
                    <p className="sporteo-modal-sub">
                      {activeBooking.venueName} •{' '}
                      {activeBooking.source === 'approved-request'
                        ? 'Approved from Dashboard'
                        : activeBooking.source === 'manual-block'
                          ? 'Reserved manually'
                          : 'Existing reservation'}
                    </p>
                  </div>
                </div>

                <div className="sporteo-form-actions">
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(null)}
                    className="sporteo-btn-cancel"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      releaseSlot(selectedSlot.slotKey);
                      setSelectedSlot(null);
                    }}
                    className="sporteo-btn-reject"
                  >
                    Release Slot
                  </button>
                </div>
              </div>
            ) : (
              <div className="sporteo-form">
                {matchingPendingForSelectedSlot.length > 0 && (
                  <div>
                    <span className="sporteo-field-label">
                      Pending Requests for This Slot
                    </span>
                    <div className="sporteo-selected-addons">
                      {matchingPendingForSelectedSlot.map((req) => (
                        <div key={req.id} className="sporteo-modal-row">
                          <div>
                            <span className="sporteo-modal-row-name">
                              {req.requesterName}
                            </span>
                            <p className="sporteo-modal-sub">{req.venueName}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              approveBooking(req.id);
                              setSelectedSlot(null);
                            }}
                            className="sporteo-btn-approve"
                          >
                            Approve
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <form onSubmit={handleManualReserve} className="sporteo-form">
                  <div>
                    <label className="sporteo-field-label">Reserve Manually For</label>
                    <input
                      type="text"
                      required
                      value={manualGuestName}
                      onChange={(e) => setManualGuestName(e.target.value)}
                      placeholder="e.g. Walk-in / Maintenance Block"
                      className="sporteo-input"
                    />
                  </div>

                  <div>
                    <label className="sporteo-field-label">Venue</label>
                    <select
                      value={manualVenueName}
                      onChange={(e) => setManualVenueName(e.target.value)}
                      className="sporteo-input"
                    >
                      {venues.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sporteo-form-actions">
                    <button
                      type="button"
                      onClick={() => setSelectedSlot(null)}
                      className="sporteo-btn-cancel"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="sporteo-btn-add">
                      Mark as Booked
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
