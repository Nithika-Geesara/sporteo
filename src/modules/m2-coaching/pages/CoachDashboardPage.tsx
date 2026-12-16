import { useNavigate } from 'react-router-dom';
import { useM2State } from '../context/useM2State';
import type { DayKey } from '../types';

const WEEK_DAYS: { day: DayKey; label: string; dateNum: string }[] = [
  { day: 'Mon', label: 'MON', dateNum: '26' },
  { day: 'Tue', label: 'TUE', dateNum: '27' },
  { day: 'Wed', label: 'WED', dateNum: '28' },
  { day: 'Thu', label: 'THU', dateNum: '29' },
  { day: 'Fri', label: 'FRI', dateNum: '30' },
  { day: 'Sat', label: 'SAT', dateNum: '31' },
  { day: 'Sun', label: 'SUN', dateNum: '01' },
];

export function CoachDashboardPage() {
  const navigate = useNavigate();
  const { courses, slots, invites, sessions, globalSearchQuery } = useM2State();

  const pendingInvites = invites.filter((i) => i.status === 'PENDING').length;
  const totalSeats = courses.reduce((sum, c) => sum + c.maxSeats, 0);
  const filledSeats = courses.reduce((sum, c) => sum + c.enrolledSeats, 0);
  const fillRate = totalSeats > 0 ? Math.round((filledSeats / totalSeats) * 100) : 84;
  const activeStudents = 72 + filledSeats;
  const todaysSessionsCount = String(
    sessions.filter((s) => s.dayNumber === 26).length + 2,
  ).padStart(2, '0');

  const query = globalSearchQuery.trim().toLowerCase();
  const visibleCourses = courses.filter((c) =>
    !query ? true : c.title.toLowerCase().includes(query) || c.venue.toLowerCase().includes(query),
  );

  // Determine badge highlight per day matching Figma: Booked (emerald), Proposed (cyan), Open (dark)
  const getDayColor = (day: DayKey): 'emerald' | 'cyan' | 'dark' => {
    const daySlots = slots.filter((s) => s.day === day);
    const hasPending = daySlots.some((s) => s.status === 'Pending');
    const hasBooked = daySlots.some((s) => s.status === 'Booked');
    if (day === 'Thu' || day === 'Sun') {
      return hasPending ? 'cyan' : hasBooked ? 'emerald' : 'dark';
    }
    if (day === 'Wed') {
      return 'dark';
    }
    if (hasBooked) return 'emerald';
    if (hasPending) return 'cyan';
    return 'dark';
  };

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-4">
          <p className="text-[12px] text-[#96a4bb]">Active Students</p>
          <p className="mt-2 text-[27px] font-bold text-[#f3f7ff]">
            {activeStudents}
          </p>
          <p className="mt-3 text-[11px] text-[#10b981]">
            +8.2% vs previous month
          </p>
        </div>

        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-4">
          <p className="text-[12px] text-[#96a4bb]">Today&apos;s Sessions</p>
          <p className="mt-2 text-[27px] font-bold text-[#f3f7ff]">
            {todaysSessionsCount}
          </p>
          <p className="mt-3 text-[11px] text-[#10b981]">
            +8.2% vs previous month
          </p>
        </div>

        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-4">
          <p className="text-[12px] text-[#96a4bb]">Course Fill Rate</p>
          <p className="mt-2 text-[27px] font-bold text-[#f3f7ff]">
            {fillRate}%
          </p>
          <p className="mt-3 text-[11px] text-[#10b981]">
            +8.2% vs previous month
          </p>
        </div>

        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-4">
          <p className="text-[12px] text-[#96a4bb]">Net Earnings (90%)</p>
          <p className="mt-2 text-[27px] font-bold text-[#f3f7ff]">LKR 189K</p>
          <p className="mt-3 text-[11px] text-[#10b981]">
            +8.2% vs previous month
          </p>
        </div>
      </section>

      {/* Middle Split: Weekly Availability & Attendance/Invites */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 lg:col-span-7">
          <h2 className="text-[17px] font-bold text-[#f3f7ff]">
            Weekly Availability &amp; Reschedule Manager
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-5 text-[12px] text-[#96a4bb]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
              Booked
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#06b6d4]" />
              Proposed
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#090d16] ring-1 ring-[#263246]" />
              Open
            </span>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2 sm:gap-3">
            {WEEK_DAYS.map((item) => {
              const color = getDayColor(item.day);
              const badgeClasses =
                color === 'emerald'
                  ? 'bg-[#10b981] text-white'
                  : color === 'cyan'
                    ? 'bg-[#06b6d4] text-white'
                    : 'bg-[#090d16] text-white border border-[#263246]/60';
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => navigate('/dashboard/coach/availability')}
                  className="flex flex-col items-center gap-1.5 rounded-lg py-1 transition hover:opacity-90"
                >
                  <span className="text-[12px] font-medium text-[#f3f7ff]">
                    {item.label}
                  </span>
                  <span
                    className={`flex h-[64px] w-full max-w-[50px] items-center justify-center rounded-[8px] text-[24px] font-bold ${badgeClasses}`}
                  >
                    {item.dateNum}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[16px] border border-[#263246] bg-[#111827] p-6 lg:col-span-5">
          <div>
            <h2 className="text-[17px] font-bold text-[#f3f7ff]">
              Attendance &amp; Club Invites
            </h2>
            <p className="mt-1.5 text-[12px] text-[#96a4bb]">
              Mark player present/absent, accept or decline requests
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/dashboard/coach/invites')}
                className="rounded-[8px] border border-[#f59e0b] bg-[#172234] px-3 py-1.5 text-[11px] font-bold text-[#f59e0b] transition hover:bg-[#f59e0b]/15"
              >
                {pendingInvites} NEW INVITES
              </button>

              <button
                type="button"
                onClick={() => navigate('/dashboard/coach/attendance')}
                className="rounded-[8px] border border-[#263246] bg-[#172234] px-3 py-1.5 text-[11px] font-semibold text-[#f3f7ff] transition hover:border-[#10b981]"
              >
                Mark Attendance
              </button>
            </div>
          </div>

          <div className="mt-6 border-t border-[#263246]/60 pt-3 text-[11px] text-[#96a4bb]">
            Tip: Accept club recruitment invites before expiration or mark
            completed 1-on-1 attendance to unlock verified reviews.
          </div>
        </div>
      </section>

      {/* Bottom Group Courses Summary */}
      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-bold text-[#f3f7ff]">
              Group Courses &nbsp;•&nbsp; Age Categories
            </h2>
            <p className="mt-1 text-[12px] text-[#96a4bb]">
              8–12 &nbsp;/&nbsp; 13–19 &nbsp;/&nbsp; 20+ &nbsp;&nbsp;|&nbsp;&nbsp;
              Capacity locked at maximum enrollment
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard/coach/courses')}
            className="rounded-[8px] border border-[#263246] bg-[#172234] px-3.5 py-1.5 text-[12px] font-semibold text-[#10b981] hover:border-[#10b981]"
          >
            Manage Courses →
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {visibleCourses.map((course) => {
            const isFull = course.enrolledSeats >= course.maxSeats;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => navigate('/dashboard/coach/courses')}
                className="flex w-full items-center justify-between rounded-[10px] border border-transparent px-3 py-2 text-left transition hover:border-[#263246] hover:bg-[#172234]/60"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`text-[16px] ${
                      isFull ? 'text-[#f59e0b]' : 'text-[#f3f7ff]'
                    }`}
                  >
                    {course.title} &nbsp;{course.enrolledSeats}/{course.maxSeats}{' '}
                    &nbsp;{isFull ? 'FULL — 409' : 'OPEN'}
                  </span>
                  <span className="rounded-md bg-[#172234] px-2 py-0.5 text-[11px] text-[#96a4bb]">
                    Age {course.ageCategory}
                  </span>
                </div>
                <span className="text-[12px] text-[#96a4bb]">
                  {course.venue}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
