import { useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Plus,
  X,
} from 'lucide-react';
import { useM2State } from '../context/useM2State';
import type { AvailabilitySlot, DayKey } from '../types';

const DAYS: { day: DayKey; dateLabel: string }[] = [
  { day: 'Mon', dateLabel: 'Oct 26' },
  { day: 'Tue', dateLabel: 'Oct 27' },
  { day: 'Wed', dateLabel: 'Oct 28' },
  { day: 'Thu', dateLabel: 'Oct 29' },
  { day: 'Fri', dateLabel: 'Oct 30' },
  { day: 'Sat', dateLabel: 'Oct 31' },
  { day: 'Sun', dateLabel: 'Nov 1' },
];

export function AvailabilityPage() {
  const {
    slots,
    addAvailabilitySlot,
    approveRescheduleSlot,
    declineRescheduleSlot,
    proposeSlotReschedule,
  } = useM2State();

  const [weekLabel, setWeekLabel] = useState('Oct 26 – Nov 1');
  const [addTargetDay, setAddTargetDay] = useState<DayKey | null>(null);
  const [newTime, setNewTime] = useState('15:00');
  const [recurring, setRecurring] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [proposeDay, setProposeDay] = useState<DayKey>('Thu');
  const [proposeTime, setProposeTime] = useState('14:00');
  const [proposeReason, setProposeReason] = useState('');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addTargetDay) return;
    const res = addAvailabilitySlot(addTargetDay, newTime, recurring);
    setFeedback(res);
    if (res.ok) {
      setAddTargetDay(null);
    }
  };

  return (
    <div className="space-y-4">
      {feedback && (
        <div
          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-[13px] ${
            feedback.ok
              ? 'border-[#10b981]/60 bg-[#10b981]/10 text-[#10b981]'
              : 'border-[#f59e0b]/60 bg-[#f59e0b]/10 text-[#f59e0b]'
          }`}
        >
          <span className="flex items-center gap-2">
            {feedback.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            {feedback.message}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-current opacity-80 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#172234] text-[#10b981]">
              <CalendarDays className="h-5 w-5" />
            </div>
            <h2 className="text-[20px] font-semibold text-[#f3f7ff]">
              Your Weekly Availability
            </h2>
          </div>

          <div className="relative">
            <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
            <select
              value={weekLabel}
              onChange={(e) => setWeekLabel(e.target.value)}
              aria-label="Select week"
              className="appearance-none rounded-[8px] border border-[#263246] bg-[#172234] py-2 pl-9 pr-9 text-[14px] font-medium text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            >
              <option value="Oct 26 – Nov 1">Oct 26 – Nov 1</option>
              <option value="Nov 2 – Nov 8">Nov 2 – Nov 8</option>
              <option value="Nov 9 – Nov 15">Nov 9 – Nov 15</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
          </div>
        </div>

        {/* 7-Day Columns Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {DAYS.map(({ day, dateLabel }) => {
            const daySlots = slots
              .filter((s) => s.day === day)
              .sort((a, b) => a.time.localeCompare(b.time));

            return (
              <div
                key={day}
                className="flex flex-col rounded-[12px] border border-[#263246] bg-[#172234] px-2.5 py-4"
              >
                <div className="mb-3 px-1">
                  <p className="text-[16px] font-semibold text-[#f3f7ff]">
                    {day}
                  </p>
                  <p className="text-[12px] text-[#96a4bb]">{dateLabel}</p>
                </div>

                <div className="flex flex-1 flex-col gap-2">
                  {daySlots.map((slot) => {
                    const isBooked = slot.status === 'Booked';
                    const isPending = slot.status === 'Pending';

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setProposeDay(slot.day);
                          setProposeTime(slot.time);
                          setProposeReason('');
                        }}
                        title={
                          slot.playerName
                            ? `${slot.sessionTitle ?? 'Session'} — ${slot.playerName}`
                            : 'Open weekly slot'
                        }
                        className={`flex h-[44px] w-full flex-col items-center justify-center rounded-[9px] text-center transition hover:brightness-110 ${
                          isBooked
                            ? 'bg-[#10b981] text-[#090d16]'
                            : isPending
                              ? 'border border-[#10b981] bg-transparent text-[#f3f7ff]'
                              : 'bg-[#263246] text-[#f3f7ff]'
                        }`}
                      >
                        <span
                          className={`text-[13px] font-medium leading-tight ${
                            isBooked ? 'text-[#090d16] font-semibold' : 'text-[#f3f7ff]'
                          }`}
                        >
                          {slot.time}
                        </span>
                        <span
                          className={`text-[10px] leading-tight ${
                            isBooked
                              ? 'text-[#090d16]/90 font-semibold'
                              : isPending
                                ? 'text-[#f59e0b] font-medium'
                                : 'text-[#5ee4b2]'
                          }`}
                        >
                          {slot.status}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setAddTargetDay(day);
                      setNewTime('15:00');
                    }}
                    aria-label={`Add slot on ${day}`}
                    className="mt-1 flex h-[40px] w-full items-center justify-center rounded-[9px] bg-[#263246]/70 text-[#96a4bb] transition hover:bg-[#263246] hover:text-[#10b981]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-[12px] text-[#96a4bb]">
          Weekly overview · 1-hour slots · All times local · Click any Pending or
          Booked slot to manage conflict-free rescheduling
        </p>
      </div>

      {/* Add Weekly Slot Modal */}
      {addTargetDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleAddSlot}
            className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                Publish Availability Slot ({addTargetDay})
              </h3>
              <button
                type="button"
                onClick={() => setAddTargetDay(null)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#96a4bb]">
                  Start Time (1-hour slot)
                </label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[14px] text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-[13px] text-[#f3f7ff]">
                <input
                  type="checkbox"
                  checked={recurring}
                  onChange={(e) => setRecurring(e.target.checked)}
                  className="h-4 w-4 accent-[#10b981]"
                />
                Repeat every {addTargetDay} (recurring weekly availability)
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAddTargetDay(null)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] font-medium text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
              >
                Publish Slot
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Slot Detail & Conflict-Free Reschedule Modal */}
      {selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                {selectedSlot.day} ({selectedSlot.dateLabel}) · {selectedSlot.time}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-1 text-[12px] text-[#96a4bb]">
              Status:{' '}
              <span className="font-semibold text-[#10b981]">
                {selectedSlot.status}
              </span>
              {selectedSlot.playerName ? ` · ${selectedSlot.playerName}` : ''}
            </p>

            {selectedSlot.status === 'Pending' &&
            selectedSlot.rescheduleProposal ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-[#f59e0b]/40 bg-[#172234] p-4 text-[13px]">
                  <p className="font-semibold text-[#f59e0b]">
                    Reschedule Proposal
                  </p>
                  <p className="mt-1 text-[#f3f7ff]">
                    Requested by: {selectedSlot.rescheduleProposal.requestedBy}
                  </p>
                  <p className="text-[#96a4bb]">
                    Move to:{' '}
                    <span className="font-semibold text-[#f3f7ff]">
                      {selectedSlot.rescheduleProposal.targetDay} at{' '}
                      {selectedSlot.rescheduleProposal.targetTime}
                    </span>
                  </p>
                  <p className="mt-1 text-[12px] text-[#96a4bb]">
                    Reason: {selectedSlot.rescheduleProposal.reason}
                  </p>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      declineRescheduleSlot(selectedSlot.id);
                      setFeedback({
                        ok: true,
                        message: 'Reschedule declined; original slot retained.',
                      });
                      setSelectedSlot(null);
                    }}
                    className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] font-medium text-[#f3f7ff]"
                  >
                    Decline
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const res = approveRescheduleSlot(selectedSlot.id);
                      setFeedback(res);
                      setSelectedSlot(null);
                    }}
                    className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
                  >
                    Approve Conflict-Free Move
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="mt-4 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const res = proposeSlotReschedule(
                    selectedSlot.id,
                    proposeDay,
                    proposeTime,
                    proposeReason,
                  );
                  setFeedback(res);
                  if (res.ok) setSelectedSlot(null);
                }}
              >
                <p className="text-[12px] text-[#96a4bb]">
                  Propose a conflict-free reschedule for this slot (system
                  checks for coach calendar overlaps):
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={proposeDay}
                    onChange={(e) => setProposeDay(e.target.value as DayKey)}
                    className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                  >
                    {DAYS.map((d) => (
                      <option key={d.day} value={d.day}>
                        {d.day} ({d.dateLabel})
                      </option>
                    ))}
                  </select>
                  <input
                    type="time"
                    value={proposeTime}
                    onChange={(e) => setProposeTime(e.target.value)}
                    className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                  />
                </div>
                <input
                  type="text"
                  value={proposeReason}
                  onChange={(e) => setProposeReason(e.target.value)}
                  placeholder="Optional reschedule note..."
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff] placeholder:text-[#96a4bb]"
                />
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(null)}
                    className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] text-[#f3f7ff]"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
                  >
                    Propose Move
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
