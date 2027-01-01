import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronDown, Clock3, MapPin, Plus, Tag } from 'lucide-react';

import { useM2 } from '../context/useM2';
import type { AgeBracket } from '../types/coaching';

const FILTER_OPTIONS: Array<{ label: string; value: 'all' | AgeBracket }> = [
  { label: 'All Age Groups', value: 'all' },
  { label: '8-12 years', value: '8-12' },
  { label: '13-19 years', value: '13-19' },
  { label: '18+ years', value: '18+' },
  { label: '20+ years', value: '20+' },
];

export function GroupCoursesPage() {
  const { state, searchQuery, incrementEnrollment } = useM2();
  const [filter, setFilter] = useState<'all' | AgeBracket>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCourses = state.courses.filter((course) => {
    const matchFilter = filter === 'all' || course.ageCategory === filter;
    const matchQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.venue.toLowerCase().includes(normalizedQuery) ||
      course.ageLabel.toLowerCase().includes(normalizedQuery);
    return matchFilter && matchQuery;
  });

  const handleTestEnroll = (courseId: string) => {
    const res = incrementEnrollment(courseId);
    setFeedback({ tone: res.ok ? 'ok' : 'err', text: res.message });
    window.setTimeout(() => setFeedback(null), 3500);
  };

  return (
    <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CalendarDays size={20} className="text-[#f3f7ff]" />
          <h2 className="text-[18px] font-semibold text-[#f3f7ff]">All Courses</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className="flex h-[36px] items-center gap-2 rounded-[8px] border border-[#263246] bg-[#172234] px-3.5 text-[13px] text-[#f3f7ff] transition-colors hover:border-[#10b981]"
            >
              <span>
                {filter === 'all'
                  ? 'Filter'
                  : FILTER_OPTIONS.find((f) => f.value === filter)?.label}
              </span>
              <ChevronDown size={15} className="text-[#96a4bb]" />
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-[42px] z-20 w-[160px] rounded-[9px] border border-[#263246] bg-[#172234] p-1 shadow-xl">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setFilter(opt.value);
                      setFilterOpen(false);
                    }}
                    className={`flex w-full rounded-[6px] px-3 py-1.5 text-left text-[12px] transition-colors ${
                      filter === opt.value
                        ? 'bg-[#10b981]/15 font-semibold text-[#10b981]'
                        : 'text-[#f3f7ff] hover:bg-[#111827]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/coaching/courses/new"
            className="flex h-[36px] items-center gap-1.5 rounded-[8px] bg-[#10b981] px-3.5 text-[13px] font-semibold text-[#090d16] transition-opacity hover:opacity-90"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add Course</span>
          </Link>
        </div>
      </div>

      {feedback && (
        <div
          className={`mt-4 rounded-[9px] border px-4 py-2.5 text-[12px] font-medium ${
            feedback.tone === 'ok'
              ? 'border-[#10b981]/50 bg-[#10b981]/10 text-[#34d399]'
              : 'border-[#f59e0b]/60 bg-[#f59e0b]/10 text-[#fbbf24]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3.5">
        {visibleCourses.map((course) => {
          const isFull = course.enrolled >= course.capacity;
          return (
            <div
              key={course.id}
              className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#263246] bg-[#172234] px-5 py-4 transition-colors hover:border-[#374a68] md:flex-row md:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[15px] font-bold text-[#f3f7ff]">{course.title}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isFull
                        ? 'bg-[#f59e0b]/15 text-[#f59e0b]'
                        : 'bg-[#10b981]/15 text-[#10b981]'
                    }`}
                  >
                    {course.enrolled}/{course.capacity} {isFull ? 'FULL' : 'OPEN'}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#96a4bb]">{course.ageLabel}</p>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-[13px]">
                <span className="inline-flex items-center gap-1.5 text-[#96a4bb]">
                  <MapPin size={14} />
                  {course.venue}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#96a4bb]">
                  <Clock3 size={14} />
                  {course.durationMinutes} mins
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3f7ff]">
                  <Tag size={14} className="text-[#96a4bb]" />
                  {course.priceLkr} LKR
                </span>
                <button
                  type="button"
                  onClick={() => handleTestEnroll(course.id)}
                  className={`rounded-[7px] border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isFull
                      ? 'border-[#f59e0b]/60 text-[#f59e0b] hover:bg-[#f59e0b]/10'
                      : 'border-[#263246] bg-[#111827] text-[#96a4bb] hover:border-[#10b981] hover:text-[#10b981]'
                  }`}
                >
                  {isFull ? 'Test 409 Lock' : '+1 Seat'}
                </button>
              </div>
            </div>
          );
        })}

        {visibleCourses.length === 0 && (
          <div className="rounded-[12px] border border-dashed border-[#263246] py-12 text-center text-[13px] text-[#96a4bb]">
            No courses match your current filter.
          </div>
        )}
      </div>
    </section>
  );
}
