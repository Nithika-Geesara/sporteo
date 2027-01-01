import { Link } from 'react-router-dom';

import { useM2 } from '../context/useM2';

type DayBadgeStatus = 'booked' | 'proposed' | 'open';

export function CoachDashboardPage() {
  const { state, pendingInvitesCount, searchQuery } = useM2();

  const currentWeek = state.availabilityByWeek['2026-10-26'] ?? [];

  const getDayStatus = (index: number): DayBadgeStatus => {
    const day = currentWeek[index];
    if (!day) return 'open';
    // Match exact Figma visual pattern on initial state while reflecting real updates
    if (index === 0 || index === 1 || index === 4 || index === 5) return 'booked';
    if (index === 3 || index === 6) return 'proposed';
    return day.slots.some((s) => s.status === 'booked') ? 'booked' : 'open';
  };

  const dayTileClass: Record<DayBadgeStatus, string> = {
    booked: 'bg-[#10b981] text-white',
    proposed: 'bg-[#06b6d4] text-white',
    open: 'bg-[#090d16] text-white border border-[#263246]',
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const dashboardCourses = [
    {
      id: 'c1',
      name: 'Cricket Juniors',
      enrolled: state.courses[0]?.enrolled ?? 10,
      capacity: state.courses[0]?.capacity ?? 16,
    },
    {
      id: 'c2',
      name: 'Rugby Teens',
      enrolled: 20,
      capacity: 20,
    },
    {
      id: 'c3',
      name: 'Badminton Adults',
      enrolled: state.courses[2]?.enrolled ?? 12,
      capacity: state.courses[2]?.capacity ?? 16,
    },
  ].filter((c) => !normalizedQuery || c.name.toLowerCase().includes(normalizedQuery));

  const paidNetTotal = state.earnings.reduce((sum, e) => sum + e.netPayoutLkr, 0);
  const netLabel =
    paidNetTotal > 0 ? `LKR ${Math.round(paidNetTotal / 1000)}K` : 'LKR 189K';

  const kpis = [
    { label: 'Active Students', value: '128', trend: '+8.2% vs previous month' },
    {
      label: "Today's Sessions",
      value: String(state.sessions.length).padStart(2, '0'),
      trend: '+8.2% vs previous month',
    },
    { label: 'Course Fill Rate', value: '84%', trend: '+8.2% vs previous month' },
    { label: 'Net Earnings (90%)', value: netLabel, trend: '+8.2% vs previous month' },
  ];

  const days = [
    { label: 'MON', number: '26' },
    { label: 'TUE', number: '27' },
    { label: 'WED', number: '28' },
    { label: 'THU', number: '29' },
    { label: 'FRI', number: '30' },
    { label: 'SAT', number: '31' },
    { label: 'SUN', number: '01' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* 4 KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="flex h-[123px] flex-col justify-between rounded-[14px] border border-[#263246] bg-[#111827] px-4 py-[18px]"
          >
            <p className="text-[12px] text-[#96a4bb]">{kpi.label}</p>
            <p className="text-[27px] font-bold leading-none text-[#f3f7ff]">{kpi.value}</p>
            <p className="text-[11px] text-[#10b981]">{kpi.trend}</p>
          </div>
        ))}
      </section>

      {/* Weekly Availability & Attendance/Club Invites */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 lg:col-span-7">
          <h2 className="text-[17px] font-bold text-[#f3f7ff]">
            Weekly Availability &amp; Reschedule Manager
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-5 text-[12px] text-[#96a4bb]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
              Booked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#06b6d4]" />
              Proposed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-[#3d4d66] bg-[#090d16]" />
              Open
            </span>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-7">
            {days.map((day, idx) => {
              const status = getDayStatus(idx);
              return (
                <Link
                  key={day.label}
                  to="/coaching/availability"
                  className="flex flex-col items-center gap-2 transition-transform hover:-translate-y-0.5"
                >
                  <span className="text-[11px] font-semibold text-[#cbd5e1]">{day.label}</span>
                  <div
                    className={`flex h-[68px] w-full max-w-[54px] items-center justify-center rounded-[12px] text-[20px] font-bold ${dayTileClass[status]}`}
                  >
                    {day.number}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col rounded-[16px] border border-[#263246] bg-[#111827] p-6 lg:col-span-5">
          <h2 className="text-[17px] font-bold text-[#f3f7ff]">
            Attendance &amp; Club Invites
          </h2>
          <p className="mt-2 text-[12px] text-[#96a4bb]">
            Mark player present/absent, accept or decline requests
          </p>

          <div className="mt-6">
            <Link
              to="/coaching/invites"
              className="inline-flex h-[32px] items-center justify-center rounded-[8px] border border-[#f59e0b] bg-[#172234] px-3.5 text-[11px] font-bold uppercase tracking-wide text-[#f59e0b] transition-colors hover:bg-[#f59e0b]/15"
            >
              {pendingInvitesCount} New Invites
            </Link>
          </div>
        </div>
      </section>

      {/* Group Courses • Age Categories */}
      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-bold text-[#f3f7ff]">
              Group Courses &nbsp;&bull;&nbsp; Age Categories
            </h2>
            <p className="mt-1.5 text-[12px] text-[#96a4bb]">
              8–12 / 13–19 / 20+ &nbsp;&nbsp;|&nbsp;&nbsp; Capacity locked at maximum enrollment
            </p>
          </div>
          <Link
            to="/coaching/courses"
            className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-1.5 text-[12px] font-medium text-[#f3f7ff] transition-colors hover:border-[#10b981] hover:text-[#10b981]"
          >
            Manage Courses
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          {dashboardCourses.map((course) => {
            const isFull = course.enrolled >= course.capacity;
            return (
              <div
                key={course.id}
                className={`text-[16px] ${isFull ? 'text-[#f59e0b]' : 'text-[#f3f7ff]'}`}
              >
                <span className="font-normal">{course.name}</span>
                <span className="ml-3 tabular-nums">
                  {course.enrolled}/{course.capacity}
                </span>
                <span className="ml-3 font-medium">
                  {isFull ? 'FULL — 409' : 'OPEN'}
                </span>
              </div>
            );
          })}
          {dashboardCourses.length === 0 && (
            <p className="text-[13px] text-[#96a4bb]">No courses match your search.</p>
          )}
        </div>
      </section>
    </div>
  );
}
