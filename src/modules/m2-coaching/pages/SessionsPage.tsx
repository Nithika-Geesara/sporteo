import { useState } from 'react';
import { CalendarClock, CalendarDays, Clock3, User, Users, X } from 'lucide-react';

import { SESSION_DAY_PILLS } from '../data/mockCoachingData';
import { useM2 } from '../context/useM2';
import type { CoachingSession } from '../types/coaching';

export function SessionsPage() {
  const { state, searchQuery, rescheduleSession } = useM2();
  const [activeDay, setActiveDay] = useState('26');
  const [editing, setEditing] = useState<CoachingSession | null>(null);
  const [nextDay, setNextDay] = useState('27');
  const [nextTime, setNextTime] = useState('11:00');
  const [modalError, setModalError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSessions = state.sessions.filter((session) => {
    const matchesDay = session.dayNumber === activeDay;
    const matchesQuery =
      !normalizedQuery ||
      session.title.toLowerCase().includes(normalizedQuery) ||
      session.clientLabel.toLowerCase().includes(normalizedQuery) ||
      session.venue.toLowerCase().includes(normalizedQuery);
    return matchesDay && matchesQuery;
  });

  const handleOpenReschedule = (session: CoachingSession) => {
    setEditing(session);
    setNextDay(session.dayNumber);
    setNextTime(session.time);
    setModalError(null);
  };

  const handleConfirmReschedule = () => {
    if (!editing) return;
    const res = rescheduleSession(editing.id, nextDay, `Oct ${nextDay}`, nextTime);
    if (!res.ok) {
      setModalError(res.message);
      return;
    }
    setEditing(null);
    setActiveDay(nextDay);
    setToast(res.message);
    window.setTimeout(() => setToast(null), 3500);
  };

  return (
    <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CalendarDays size={20} className="text-[#f3f7ff]" />
          <h2 className="text-[18px] font-semibold text-[#f3f7ff]">All Sessions</h2>
        </div>

        <div className="flex items-center gap-2 text-[15px] text-[#cbd5e1]">
          <Clock3 size={17} className="text-[#96a4bb]" />
          <span>October 2026</span>
        </div>
      </div>

      {/* Day Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {SESSION_DAY_PILLS.map((day) => {
          const active = activeDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`h-[26px] min-w-[66px] rounded-full text-[11px] font-semibold transition-colors ${
                active
                  ? 'bg-[#10b981] text-[#090d16]'
                  : 'bg-[#172234] text-[#96a4bb] hover:bg-[#1f2e46] hover:text-[#f3f7ff]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {toast && (
        <div className="mt-4 rounded-[9px] border border-[#10b981]/50 bg-[#10b981]/10 px-4 py-2 text-[12px] font-medium text-[#34d399]">
          {toast}
        </div>
      )}

      {/* Session Cards */}
      <div className="mt-6 flex flex-col gap-3.5">
        {visibleSessions.map((session) => (
          <div
            key={session.id}
            className="grid grid-cols-1 items-center gap-4 rounded-[12px] border border-[#263246] bg-[#172234] px-5 py-4 lg:grid-cols-12"
          >
            <div className="lg:col-span-3">
              <h3 className="text-[15px] font-semibold text-[#f3f7ff]">{session.title}</h3>
              <p className="mt-1 text-[12px] text-[#96a4bb]">{session.clientLabel}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4">
              <span className="inline-flex h-[28px] min-w-[116px] items-center justify-center gap-1.5 rounded-full border border-[#2f415d] px-3 text-[12px] text-[#cbd5e1]">
                {session.kind === 'Group' ? <Users size={13} /> : <User size={13} />}
                {session.kind}
              </span>

              <span className="inline-flex h-[28px] min-w-[74px] items-center justify-center rounded-full border border-[#2f415d] px-3 text-[12px] text-[#cbd5e1]">
                {session.durationLabel}
              </span>
            </div>

            <div className="text-[12px] text-[#96a4bb] lg:col-span-3">
              <p>Venue: {session.venue}</p>
              <p className="mt-0.5">Price: {session.priceLkr} LKR</p>
            </div>

            <div className="flex items-center justify-start gap-2 lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={() => handleOpenReschedule(session)}
                title="Click to reschedule (with conflict check)"
                className="flex h-[38px] min-w-[82px] items-center justify-center rounded-[8px] border border-[#2f415d] bg-[#1b273a] px-3 text-[12px] font-semibold text-[#f3f7ff] transition-colors hover:border-[#10b981] hover:text-[#10b981]"
              >
                {session.time}
              </button>
            </div>
          </div>
        ))}

        {visibleSessions.length === 0 && (
          <div className="rounded-[12px] border border-dashed border-[#263246] py-12 text-center text-[13px] text-[#96a4bb]">
            No sessions scheduled on Oct {activeDay}. Select another day pill above.
          </div>
        )}
      </div>

      {/* Conflict-Free Reschedule Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[420px] rounded-[14px] border border-[#263246] bg-[#111827] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#f3f7ff]">
                <CalendarClock size={18} className="text-[#10b981]" />
                <h3 className="text-[16px] font-bold">Reschedule Session</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[#96a4bb] hover:bg-[#172234] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-2 text-[13px] text-[#96a4bb]">
              {editing.title} &middot; {editing.clientLabel}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-[12px] text-[#96a4bb]">Day (Oct)</label>
                <select
                  value={nextDay}
                  onChange={(e) => setNextDay(e.target.value)}
                  className="h-[40px] w-full rounded-[8px] border border-[#263246] bg-[#172234] px-3 text-[13px] text-[#f3f7ff] outline-none focus:border-[#10b981]"
                >
                  {SESSION_DAY_PILLS.map((d) => (
                    <option key={d} value={d}>
                      Oct {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] text-[#96a4bb]">Start Time</label>
                <input
                  type="time"
                  value={nextTime}
                  onChange={(e) => setNextTime(e.target.value)}
                  className="h-[40px] w-full rounded-[8px] border border-[#263246] bg-[#172234] px-3 text-[13px] text-[#f3f7ff] outline-none focus:border-[#10b981]"
                />
              </div>
            </div>

            {modalError && (
              <p className="mt-4 rounded-[8px] border border-[#ef4444]/50 bg-[#ef4444]/10 px-3 py-2 text-[12px] text-[#f87171]">
                {modalError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-[38px] rounded-[8px] bg-[#263246] px-4 text-[12px] font-semibold text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReschedule}
                className="h-[38px] rounded-[8px] bg-[#10b981] px-4 text-[12px] font-semibold text-[#090d16]"
              >
                Check &amp; Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
