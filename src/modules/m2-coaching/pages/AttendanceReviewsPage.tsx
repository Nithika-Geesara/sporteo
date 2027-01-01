import { useState } from 'react';
import { CalendarDays, ChevronDown, Star } from 'lucide-react';

import { MONTH_OPTIONS } from '../data/mockCoachingData';
import { useM2 } from '../context/useM2';
import type { AttendanceStatus } from '../types/coaching';

const statusOrder: AttendanceStatus[] = [
  'Completed',
  'Pending Review',
  'Present',
  'Absent',
];

const statusBadgeStyle: Record<AttendanceStatus, string> = {
  Completed: 'bg-[#10b981] text-[#090d16]',
  'Pending Review': 'bg-[#f59e0b] text-[#090d16]',
  Present: 'bg-[#06b6d4] text-[#090d16]',
  Absent: 'bg-[#ef4444]/20 text-[#f87171] border border-[#ef4444]/50',
};

export function AttendanceReviewsPage() {
  const { state, searchQuery, updateAttendanceStatus } = useM2();
  const [selectedMonth, setSelectedMonth] = useState('October 2026');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const records = state.attendance.filter((r) => {
    const matchMonth = r.month === selectedMonth;
    const matchQuery =
      !normalizedQuery ||
      r.participant.toLowerCase().includes(normalizedQuery) ||
      r.subtitle.toLowerCase().includes(normalizedQuery);
    return matchMonth && matchQuery;
  });

  const reviews = state.reviews.filter((r) => {
    const matchMonth = r.month === selectedMonth;
    const matchQuery =
      !normalizedQuery ||
      r.playerName.toLowerCase().includes(normalizedQuery) ||
      r.comment.toLowerCase().includes(normalizedQuery);
    return matchMonth && matchQuery;
  });

  const cycleAttendance = (id: string, current: AttendanceStatus) => {
    const next = statusOrder[(statusOrder.indexOf(current) + 1) % statusOrder.length];
    updateAttendanceStatus(id, next);
  };

  return (
    <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-medium text-[#f3f7ff]">Coach Calendar</h2>
          <p className="mt-1 text-[13px] text-[#96a4bb]">
            Manage your sessions and player feedback
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex h-[38px] items-center gap-2.5 rounded-[10px] border border-[#263246] bg-[#172234] px-3.5 text-[13px] font-medium text-[#f3f7ff] transition-colors hover:border-[#10b981]"
          >
            <CalendarDays size={16} />
            <span>{selectedMonth}</span>
            <ChevronDown size={15} className="text-[#96a4bb]" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-[44px] z-20 w-[170px] rounded-[9px] border border-[#263246] bg-[#172234] p-1 shadow-xl">
              {MONTH_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setSelectedMonth(m);
                    setDropdownOpen(false);
                  }}
                  className={`flex w-full rounded-[6px] px-3 py-1.5 text-left text-[12px] transition-colors ${
                    m === selectedMonth
                      ? 'bg-[#10b981]/15 font-semibold text-[#10b981]'
                      : 'text-[#f3f7ff] hover:bg-[#111827]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Attended Sessions */}
        <div className="lg:col-span-7">
          <h3 className="mb-3.5 text-[16px] font-medium text-[#f3f7ff]">Attended Sessions</h3>

          <div className="flex flex-col gap-3">
            {records.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#263246] bg-[#172234] px-5 py-4"
              >
                <div className="flex items-center gap-5">
                  <div className="w-[52px] shrink-0">
                    <p className="text-[11px] text-[#96a4bb]">{rec.dateShort}</p>
                    <p className="text-[14px] font-bold text-[#f3f7ff]">{rec.time}</p>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#f3f7ff]">
                      {rec.participant}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#96a4bb]">{rec.subtitle}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => cycleAttendance(rec.id, rec.status)}
                  title="Click to update attendance status"
                  className={`rounded-[6px] px-3 py-1 text-[11px] font-bold transition-transform active:scale-95 ${statusBadgeStyle[rec.status]}`}
                >
                  {rec.status}
                </button>
              </div>
            ))}

            {records.length === 0 && (
              <p className="rounded-[12px] border border-dashed border-[#263246] p-6 text-center text-[13px] text-[#96a4bb]">
                No sessions recorded for {selectedMonth}.
              </p>
            )}
          </div>
        </div>

        {/* Received Reviews */}
        <div className="lg:col-span-5">
          <h3 className="mb-3.5 text-[16px] font-medium text-[#f3f7ff]">Received Reviews</h3>

          <div className="flex flex-col gap-3">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-[12px] border border-[#263246] bg-[#172234] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[14px] font-semibold text-[#f3f7ff]">{rev.playerName}</h4>
                  <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#f3f7ff]">
                    <Star size={14} className="fill-[#f59e0b] text-[#f59e0b]" />
                    {rev.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#96a4bb]">
                  {rev.comment}
                </p>
              </article>
            ))}

            {reviews.length === 0 && (
              <p className="rounded-[12px] border border-dashed border-[#263246] p-6 text-center text-[13px] text-[#96a4bb]">
                No verified reviews for {selectedMonth}.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
