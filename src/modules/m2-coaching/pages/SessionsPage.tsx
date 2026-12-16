import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  User,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useM2State } from '../context/useM2State';
import type { CoachingSession, SessionType } from '../types';

const DAY_PILLS = [24, 25, 26, 27, 28, 29, 30];

export function SessionsPage() {
  const {
    sessions,
    globalSearchQuery,
    bookOneOnOneSession,
    rescheduleSession,
  } = useM2State();

  const [selectedDay, setSelectedDay] = useState(26);
  const [showBookModal, setShowBookModal] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] =
    useState<CoachingSession | null>(null);
  const [newDay, setNewDay] = useState(27);
  const [newTime, setNewTime] = useState('10:00');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // New booking form state
  const [title, setTitle] = useState('Powerplay Batting 1-on-1');
  const [clientName, setClientName] = useState('Nethma Fernando');
  const [sessionType, setSessionType] = useState<SessionType>('Individual');
  const [durationLabel, setDurationLabel] = useState('1h');
  const [venue, setVenue] = useState('Colombo SSC');
  const [priceLkr, setPriceLkr] = useState('3500');
  const [bookTime, setBookTime] = useState('16:00');

  const query = globalSearchQuery.trim().toLowerCase();
  const visibleSessions = sessions.filter((s) => {
    const matchesDay = s.dayNumber === selectedDay;
    const matchesSearch =
      !query ||
      s.title.toLowerCase().includes(query) ||
      s.clientName.toLowerCase().includes(query) ||
      s.venue.toLowerCase().includes(query);
    return matchesDay && matchesSearch;
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const res = bookOneOnOneSession({
      title,
      clientName,
      sessionType,
      durationLabel,
      venue,
      priceLkr: Number(priceLkr) || 3500,
      dayNumber: selectedDay,
      time: bookTime,
    });
    setFeedback(res);
    if (res.ok) setShowBookModal(false);
  };

  const handleReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget) return;
    const res = rescheduleSession(rescheduleTarget.id, newDay, newTime);
    setFeedback(res);
    if (res.ok) setRescheduleTarget(null);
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
          <button type="button" onClick={() => setFeedback(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-[#f3f7ff]" />
            <h2 className="text-[16px] font-medium text-[#f3f7ff]">
              All Sessions
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[14px] text-[#96a4bb]">
              <Clock className="h-4 w-4" />
              October 2026
            </span>
            <button
              type="button"
              onClick={() => setShowBookModal(true)}
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#10b981] px-3.5 py-2 text-[13px] font-semibold text-[#090d16] hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Book 1-on-1
            </button>
          </div>
        </div>

        {/* Date Strip */}
        <div className="mt-5 flex flex-wrap gap-2">
          {DAY_PILLS.map((day) => {
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`h-[28px] min-w-[56px] rounded-full border text-[12px] font-semibold transition ${
                  active
                    ? 'border-[#10b981] bg-[#10b981] text-[#090d16]'
                    : 'border-[#263246] bg-[#172234] text-[#96a4bb] hover:text-[#f3f7ff]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Session Cards */}
        <div className="mt-6 space-y-3.5">
          {visibleSessions.map((session) => (
            <div
              key={session.id}
              className="grid grid-cols-1 items-center gap-4 rounded-[12px] border border-[#263246] bg-[#172234] p-4 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <p className="text-[16px] font-semibold text-[#f3f7ff]">
                  {session.title}
                </p>
                <p className="mt-0.5 text-[13px] text-[#96a4bb]">
                  {session.sessionType === 'Group' ? 'Clients' : 'Client'}:{' '}
                  {session.clientName}
                </p>
              </div>

              <div className="flex items-center gap-2 md:col-span-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#263246] bg-[#111827] px-3 py-1 text-[12px] text-[#f3f7ff]">
                  {session.sessionType === 'Individual' ? (
                    <User className="h-3.5 w-3.5 text-[#96a4bb]" />
                  ) : session.sessionType === 'Group' ? (
                    <Users className="h-3.5 w-3.5 text-[#96a4bb]" />
                  ) : (
                    <Video className="h-3.5 w-3.5 text-[#96a4bb]" />
                  )}
                  {session.sessionType}
                </span>

                <span className="rounded-full border border-[#263246] bg-[#111827] px-3 py-1 text-[12px] text-[#96a4bb]">
                  {session.durationLabel}
                </span>
              </div>

              <div className="text-[13px] md:col-span-3">
                <p className="text-[#96a4bb]">Venue: {session.venue}</p>
                <p className="text-[#96a4bb]">
                  Price: <span className="text-[#f3f7ff]">{session.priceLkr} LKR</span>
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 md:col-span-2">
                <button
                  type="button"
                  onClick={() => {
                    setRescheduleTarget(session);
                    setNewDay(session.dayNumber);
                    setNewTime(session.time);
                  }}
                  title="Propose conflict-free reschedule"
                  className="rounded-[10px] border border-[#263246] bg-[#111827] px-4 py-2 text-[13px] font-semibold text-[#f3f7ff] transition hover:border-[#10b981] hover:text-[#10b981]"
                >
                  {session.time}
                </button>
              </div>
            </div>
          ))}

          {visibleSessions.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#263246] p-8 text-center text-[13px] text-[#96a4bb]">
              No sessions scheduled for October {selectedDay}, 2026. Use &ldquo;Book
              1-on-1&rdquo; to add one.
            </div>
          )}
        </div>
      </div>

      {/* Book 1-on-1 Session Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleBook}
            className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                Book 1-on-1 Session (Oct {selectedDay})
              </h3>
              <button
                type="button"
                onClick={() => setShowBookModal(false)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Session title"
                required
                className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
              />
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Player name"
                required
                className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={sessionType}
                  onChange={(e) => setSessionType(e.target.value as SessionType)}
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                >
                  <option value="Individual">Individual</option>
                  <option value="Group">Group</option>
                  <option value="Online">Online</option>
                </select>
                <input
                  type="text"
                  value={durationLabel}
                  onChange={(e) => setDurationLabel(e.target.value)}
                  placeholder="Duration (e.g. 1h)"
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Venue"
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                />
                <input
                  type="time"
                  value={bookTime}
                  onChange={(e) => setBookTime(e.target.value)}
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                />
              </div>
              <input
                type="number"
                value={priceLkr}
                onChange={(e) => setPriceLkr(e.target.value)}
                placeholder="Price (LKR)"
                className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowBookModal(false)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
              >
                Schedule Session
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Conflict-Free Reschedule Modal */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleReschedule}
            className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                Reschedule: {rescheduleTarget.title}
              </h3>
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-[12px] text-[#96a4bb]">
              Overlap detection prevents double-booking across your coach
              calendar.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-[12px] text-[#96a4bb]">
                  Day (October 2026)
                </label>
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                >
                  {DAY_PILLS.map((d) => (
                    <option key={d} value={d}>
                      Oct {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[12px] text-[#96a4bb]">
                  New Start Time
                </label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
              >
                Propose Conflict-Free Move
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
