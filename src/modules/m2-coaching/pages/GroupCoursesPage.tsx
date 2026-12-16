import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Plus,
  Tag,
  UserCheck,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useM2State } from '../context/useM2State';
import type { AgeCategory, EnrollFeedback, GroupCourse } from '../types';

export function GroupCoursesPage() {
  const navigate = useNavigate();
  const { courses, globalSearchQuery, enrollInCourse } = useM2State();
  const [ageFilter, setAgeFilter] = useState<'ALL' | AgeCategory>('ALL');
  const [enrollTarget, setEnrollTarget] = useState<GroupCourse | null>(null);
  const [playerName, setPlayerName] = useState('Kavindu Silva');
  const [playerDob, setPlayerDob] = useState('2015-05-14');
  const [submitting, setSubmitting] = useState(false);
  const [enrollResult, setEnrollResult] = useState<EnrollFeedback | null>(null);

  const query = globalSearchQuery.trim().toLowerCase();
  const filteredCourses = courses.filter((c) => {
    const matchesAge = ageFilter === 'ALL' || c.ageCategory === ageFilter;
    const matchesQuery =
      !query ||
      c.title.toLowerCase().includes(query) ||
      c.venue.toLowerCase().includes(query) ||
      c.sport.toLowerCase().includes(query);
    return matchesAge && matchesQuery;
  });

  const handleTestEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollTarget) return;
    setSubmitting(true);
    const res = await enrollInCourse(enrollTarget.id, playerName, playerDob);
    setEnrollResult(res);
    setSubmitting(false);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-[#f3f7ff]" />
            <h2 className="text-[16px] font-medium text-[#f3f7ff]">
              All Courses
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={ageFilter}
                onChange={(e) =>
                  setAgeFilter(e.target.value as 'ALL' | AgeCategory)
                }
                aria-label="Filter courses by age category"
                className="appearance-none rounded-[8px] border border-[#263246] bg-[#172234] py-2 pl-4 pr-9 text-[14px] font-semibold text-[#96a4bb] focus:border-[#10b981] focus:outline-none"
              >
                <option value="ALL">Filter: All Ages</option>
                <option value="8-12">Age 8-12</option>
                <option value="13-19">Age 13-19</option>
                <option value="20+">Age 20+</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
            </div>

            <button
              type="button"
              onClick={() => navigate('/dashboard/coach/courses/new')}
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#10b981] px-4 py-2 text-[14px] font-semibold text-[#090d16] transition hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Add Course
            </button>
          </div>
        </div>

        {/* Course Cards */}
        <div className="mt-6 space-y-4">
          {filteredCourses.map((course) => {
            const isFull = course.enrolledSeats >= course.maxSeats;
            return (
              <div
                key={course.id}
                className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#263246] bg-[#172234] p-5 md:flex-row md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[16px] font-semibold text-[#f3f7ff]">
                      {course.title}
                    </h3>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        isFull
                          ? 'border border-[#f59e0b]/60 bg-[#f59e0b]/10 text-[#f59e0b]'
                          : 'border border-[#10b981]/50 bg-[#10b981]/10 text-[#10b981]'
                      }`}
                    >
                      {course.enrolledSeats}/{course.maxSeats}{' '}
                      {isFull ? 'FULL — 409' : 'OPEN'}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#96a4bb]">
                    Age: {course.ageCategory} years
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[14px]">
                  <span className="inline-flex items-center gap-1.5 text-[#96a4bb]">
                    <MapPin className="h-4 w-4" />
                    {course.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#96a4bb]">
                    <Clock className="h-4 w-4" />
                    {course.durationMinutes} mins
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3f7ff]">
                    <Tag className="h-4 w-4 text-[#96a4bb]" />
                    {course.priceLkr} LKR
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setEnrollTarget(course);
                      setEnrollResult(null);
                      setPlayerDob(
                        course.ageCategory === '8-12'
                          ? '2016-04-10'
                          : course.ageCategory === '13-19'
                            ? '2010-08-18'
                            : '1999-02-12',
                      );
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263246] bg-[#111827] px-3 py-1.5 text-[12px] font-semibold text-[#10b981] hover:border-[#10b981]"
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Enroll Check
                  </button>
                </div>
              </div>
            );
          })}

          {filteredCourses.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#263246] p-8 text-center text-[13px] text-[#96a4bb]">
              No group courses match your filter.
            </div>
          )}
        </div>
      </div>

      {/* Age Eligibility + Atomic Capacity Lock Enrollment Modal */}
      {enrollTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleTestEnroll}
            className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                DOB Eligibility &amp; Seat Lock
              </h3>
              <button
                type="button"
                onClick={() => setEnrollTarget(null)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-1 text-[12px] text-[#96a4bb]">
              {enrollTarget.title} · Required Age:{' '}
              <span className="font-semibold text-[#10b981]">
                {enrollTarget.ageCategory}
              </span>{' '}
              · Capacity: {enrollTarget.enrolledSeats}/{enrollTarget.maxSeats}
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-[12px] text-[#96a4bb]">
                  Player Name
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[14px] text-[#f3f7ff]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[12px] text-[#96a4bb]">
                  Player Date of Birth (checked by m2-course-enroll Lambda)
                </label>
                <input
                  type="date"
                  value={playerDob}
                  onChange={(e) => setPlayerDob(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[14px] text-[#f3f7ff]"
                />
              </div>
            </div>

            {enrollResult && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-[12px] ${
                  enrollResult.ok
                    ? 'border-[#10b981]/50 bg-[#10b981]/10 text-[#10b981]'
                    : 'border-[#f59e0b]/50 bg-[#f59e0b]/10 text-[#f59e0b]'
                }`}
              >
                {enrollResult.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <div>
                  <p className="font-semibold">
                    HTTP {enrollResult.statusCode} · Age {enrollResult.computedAge}
                  </p>
                  <p>{enrollResult.message}</p>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEnrollTarget(null)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] text-[#f3f7ff]"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16] disabled:opacity-50"
              >
                {submitting ? 'Checking...' : 'Validate & Lock Seat'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
