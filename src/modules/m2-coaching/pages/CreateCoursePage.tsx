import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

import { VENUE_OPTIONS } from '../data/mockCoachingData';
import { useM2 } from '../context/useM2';
import type { AgeBracket } from '../types/coaching';

const DURATION_OPTIONS = [
  { label: '30 min', minutes: 30 },
  { label: '1 hour', minutes: 60 },
  { label: '90 min', minutes: 90 },
  { label: '2 hours', minutes: 120 },
];

const AGE_GROUPS: Array<{ label: string; value: AgeBracket }> = [
  { label: '8-12 years (Juniors)', value: '8-12' },
  { label: '13-19 years (Teens)', value: '13-19' },
  { label: '18+ years', value: '18+' },
  { label: '20+ years (Adults)', value: '20+' },
];

export function CreateCoursePage() {
  const navigate = useNavigate();
  const { addCourse } = useM2();

  const [courseName, setCourseName] = useState('');
  const [ageCategory, setAgeCategory] = useState<AgeBracket | ''>('');
  const [venue, setVenue] = useState('');
  const [price, setPrice] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [capacity, setCapacity] = useState('16');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!courseName.trim() || !ageCategory || !venue || !price.trim()) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    const parsedPrice = Number(price);
    const parsedCapacity = Number(capacity) || 16;
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid positive price in LKR.');
      return;
    }

    addCourse({
      title: courseName.trim(),
      ageCategory,
      venue,
      priceLkr: parsedPrice,
      durationMinutes,
      capacity: Math.max(1, parsedCapacity),
    });

    navigate('/coaching/courses');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 sm:p-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#96a4bb]">
        COACH / COURSES
      </p>
      <h2 className="mt-2 text-[28px] font-normal tracking-tight text-[#f3f7ff]">
        Create new course
      </h2>
      <p className="mt-1 text-[13px] text-[#96a4bb]">
        Set up the details for your next coaching course.
      </p>

      <div className="my-6 h-px w-full bg-[#263246]" />

      <div className="flex flex-col gap-6">
        {/* Course name */}
        <div>
          <label
            htmlFor="course-name"
            className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]"
          >
            Course name *
          </label>
          <input
            id="course-name"
            type="text"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="e.g. Junior football fundamentals"
            className="h-[46px] w-full rounded-[9px] border border-[#263246] bg-[#172234] px-4 text-[13px] text-[#f3f7ff] placeholder-[#71829e] outline-none transition-colors focus:border-[#10b981]"
          />
        </div>

        {/* Age category + Venue */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="md:col-span-4">
            <label
              htmlFor="age-category"
              className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]"
            >
              Age category *
            </label>
            <div className="relative">
              <select
                id="age-category"
                value={ageCategory}
                onChange={(e) => setAgeCategory(e.target.value as AgeBracket | '')}
                className="h-[46px] w-full appearance-none rounded-[9px] border border-[#263246] bg-[#172234] px-4 pr-10 text-[13px] text-[#f3f7ff] outline-none transition-colors focus:border-[#10b981]"
              >
                <option value="">Select age group</option>
                {AGE_GROUPS.map((grp) => (
                  <option key={grp.value} value={grp.value}>
                    {grp.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#96a4bb]"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <label
              htmlFor="course-venue"
              className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]"
            >
              Venue *
            </label>
            <div className="relative">
              <select
                id="course-venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="h-[46px] w-full appearance-none rounded-[9px] border border-[#263246] bg-[#172234] px-4 pr-10 text-[13px] text-[#f3f7ff] outline-none transition-colors focus:border-[#10b981]"
              >
                <option value="">Select a venue</option>
                {VENUE_OPTIONS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#96a4bb]"
              />
            </div>
          </div>
        </div>

        {/* Price + Duration */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="md:col-span-4">
            <label
              htmlFor="course-price"
              className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]"
            >
              Price *
            </label>
            <div className="flex h-[46px] items-center rounded-[9px] border border-[#263246] bg-[#172234] px-4 focus-within:border-[#10b981]">
              <input
                id="course-price"
                type="number"
                min="0"
                step="100"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full bg-transparent text-[13px] text-[#f3f7ff] placeholder-[#71829e] outline-none"
              />
              <span className="shrink-0 pl-2 text-[12px] text-[#96a4bb]">per course</span>
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="mb-2 text-[13px] font-semibold text-[#f3f7ff]">Duration *</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DURATION_OPTIONS.map((opt) => {
                const active = durationMinutes === opt.minutes;
                return (
                  <button
                    key={opt.minutes}
                    type="button"
                    onClick={() => setDurationMinutes(opt.minutes)}
                    className={`h-[38px] rounded-[9px] text-[12px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#10b981] text-[#090d16]'
                        : 'border border-[#263246] bg-[#172234] text-[#cbd5e1] hover:border-[#10b981]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Optional seat capacity row */}
        <div className="max-w-[220px]">
          <label
            htmlFor="course-capacity"
            className="mb-2 block text-[12px] font-medium text-[#96a4bb]"
          >
            Seat limit (atomic capacity lock)
          </label>
          <input
            id="course-capacity"
            type="number"
            min="1"
            max="100"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="h-[40px] w-full rounded-[9px] border border-[#263246] bg-[#172234] px-3 text-[13px] text-[#f3f7ff] outline-none focus:border-[#10b981]"
          />
        </div>

        <p className="text-[11px] text-[#96a4bb]">* Required fields</p>

        {error && (
          <div className="rounded-[8px] border border-[#ef4444]/50 bg-[#ef4444]/10 px-4 py-2.5 text-[12px] text-[#f87171]">
            {error}
          </div>
        )}
      </div>

      <div className="my-6 h-px w-full bg-[#263246]" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[12px] text-[#96a4bb]">
          Review your details before creating the course.
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/coaching/courses')}
            className="h-[42px] rounded-[9px] bg-[#263246] px-6 text-[13px] font-semibold text-[#f3f7ff] transition-colors hover:bg-[#31415a]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-[42px] rounded-[9px] bg-[#10b981] px-7 text-[13px] font-semibold text-[#090d16] transition-opacity hover:opacity-90"
          >
            Create course
          </button>
        </div>
      </div>
    </form>
  );
}
