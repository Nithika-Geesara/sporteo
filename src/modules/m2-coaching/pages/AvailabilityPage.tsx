import { useState } from 'react';
import { CalendarDays, ChevronDown, Clock3, Plus } from 'lucide-react';

import { WEEK_OPTIONS } from '../data/mockCoachingData';
import { useM2 } from '../context/useM2';
import type { SlotStatus } from '../types/coaching';

const slotStyle: Record<SlotStatus, { card: string; label: string; text: string }> = {
  free: {
    card: 'bg-[#1d2738] border border-transparent hover:border-[#3c4d69]',
    label: 'text-[#96a4bb]',
    text: 'Free',
  },
  pending: {
    card: 'bg-[#111827] border border-[#10b981]',
    label: 'text-[#f59e0b]',
    text: 'Pending',
  },
  booked: {
    card: 'bg-[#10b981] border border-[#10b981]',
    label: 'text-[#090d16]/85',
    text: 'Booked',
  },
};

export function AvailabilityPage() {
  const { state, setWeekKey, cycleSlotStatus, addTimeSlot } = useM2();
  const [weekMenuOpen, setWeekMenuOpen] = useState(false);
  const [addingDayId, setAddingDayId] = useState<string | null>(null);
  const [newTime, setNewTime] = useState('15:00');

  const activeWeekLabel =
    WEEK_OPTIONS.find((w) => w.key === state.weekKey)?.label ?? WEEK_OPTIONS[0].label;
  const days = state.availabilityByWeek[state.weekKey] ?? [];

  const handleConfirmAdd = (dayId: string) => {
    if (newTime.trim()) {
      addTimeSlot(dayId, newTime.trim());
    }
    setAddingDayId(null);
  };

  return (
    <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CalendarDays className="text-[#f3f7ff]" size={22} />
          <h2 className="text-[20px] font-semibold text-[#f3f7ff] sm:text-[22px]">
            Your Weekly Availability
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setWeekMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 rounded-[10px] border border-[#263246] bg-[#172234] px-3.5 py-2 text-[13px] font-medium text-[#f3f7ff] transition-colors hover:border-[#10b981]"
          >
            <Clock3 size={16} className="text-[#f3f7ff]" />
            <span>{activeWeekLabel}</span>
            <ChevronDown size={15} className="text-[#96a4bb]" />
          </button>

          {weekMenuOpen && (
            <div className="absolute right-0 top-[44px] z-20 w-[180px] rounded-[10px] border border-[#263246] bg-[#172234] p-1 shadow-xl">
              {WEEK_OPTIONS.map((week) => (
                <button
                  key={week.key}
                  type="button"
                  onClick={() => {
                    setWeekKey(week.key);
                    setWeekMenuOpen(false);
                  }}
                  className={`flex w-full items-center rounded-[7px] px-3 py-2 text-left text-[13px] transition-colors ${
                    week.key === state.weekKey
                      ? 'bg-[#10b981]/15 font-semibold text-[#10b981]'
                      : 'text-[#f3f7ff] hover:bg-[#111827]'
                  }`}
                >
                  {week.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 7-Day Availability Grid */}
      <div className="coach-portal-scroll mt-6 overflow-x-auto pb-2">
        <div className="grid min-w-[780px] grid-cols-7 gap-3">
          {days.map((day) => (
            <div
              key={day.id}
              className="flex min-h-[420px] flex-col rounded-[12px] border border-[#263246] bg-[#172234]/70 p-2.5"
            >
              <div className="mb-3 px-1">
                <p className="text-[14px] font-semibold text-[#f3f7ff]">{day.dayShort}</p>
                <p className="text-[11px] text-[#96a4bb]">{day.dateLabel}</p>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {day.slots.map((slot) => {
                  const s = slotStyle[slot.status];
                  const isBooked = slot.status === 'booked';
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => cycleSlotStatus(day.id, slot.id)}
                      title="Click to cycle: Free → Pending → Booked"
                      className={`flex h-[48px] w-full flex-col items-center justify-center rounded-[8px] transition-all active:scale-[0.98] ${s.card}`}
                    >
                      <span
                        className={`text-[12px] font-semibold leading-tight ${
                          isBooked ? 'text-[#090d16]' : 'text-[#f3f7ff]'
                        }`}
                      >
                        {slot.time}
                      </span>
                      <span className={`mt-0.5 text-[10px] font-medium ${s.label}`}>
                        {s.text}
                      </span>
                    </button>
                  );
                })}

                {addingDayId === day.id ? (
                  <div className="flex flex-col gap-1.5 rounded-[8px] border border-[#10b981] bg-[#090d16] p-2">
                    <input
                      type="text"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      placeholder="15:00"
                      className="w-full rounded bg-[#172234] px-2 py-1 text-center text-[11px] text-[#f3f7ff] outline-none"
                    />
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => handleConfirmAdd(day.id)}
                        className="flex-1 rounded bg-[#10b981] py-1 text-[10px] font-semibold text-[#090d16]"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingDayId(null)}
                        className="flex-1 rounded bg-[#263246] py-1 text-[10px] text-[#f3f7ff]"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAddingDayId(day.id);
                      setNewTime('15:00');
                    }}
                    aria-label={`Add time slot on ${day.dayShort}`}
                    className="flex h-[40px] w-full items-center justify-center rounded-[8px] bg-[#243044] text-[#cbd5e1] transition-colors hover:bg-[#2c3b54] hover:text-[#10b981]"
                  >
                    <Plus size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[11px] text-[#96a4bb]">
        Weekly overview &middot; 1-hour slots &middot; All times local &middot; Click any slot to
        cycle status (Free &rarr; Pending &rarr; Booked)
      </p>
    </section>
  );
}
