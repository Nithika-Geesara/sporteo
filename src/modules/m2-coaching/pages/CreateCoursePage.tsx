import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useM2State } from '../context/useM2State';
import type { AgeCategory } from '../types';

const DURATION_OPTIONS = [
  { label: '30 min', minutes: 30 },
  { label: '1 hour', minutes: 60 },
  { label: '90 min', minutes: 90 },
  { label: '2 hours', minutes: 120 },
];

export function CreateCoursePage() {
  const navigate = useNavigate();
  const { createGroupCourse } = useM2State();

  const [title, setTitle] = useState('');
  const [ageCategory, setAgeCategory] = useState<AgeCategory | ''>('');
  const [venue, setVenue] = useState('');
  const [priceLkr, setPriceLkr] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [maxSeats, setMaxSeats] = useState('16');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !ageCategory || !venue.trim() || !priceLkr.trim()) {
      setError('Please complete all required fields marked with *.');
      return;
    }

    createGroupCourse({
      title,
      sport: 'Cricket',
      ageCategory,
      venue,
      priceLkr: Number(priceLkr) || 2500,
      durationMinutes,
      maxSeats: Math.max(1, Number(maxSeats) || 16),
    });

    navigate('/dashboard/coach/courses');
  };

  return (
    <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 sm:p-8">
      <p className="text-[11px] font-semibold tracking-wider text-[#96a4bb] uppercase">
        COACH / COURSES
      </p>
      <h2 className="mt-1 text-[28px] font-bold text-[#f3f7ff]">
        Create new course
      </h2>
      <p className="mt-1 text-[13px] text-[#96a4bb]">
        Set up the details for your next coaching course.
      </p>

      <hr className="my-6 border-[#263246]" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-lg border border-[#f59e0b]/60 bg-[#f59e0b]/10 px-4 py-2.5 text-[13px] text-[#f59e0b]">
            {error}
          </div>
        )}

        <div>
          <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
            Course name *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Junior football fundamentals"
            className="h-[46px] w-full rounded-[10px] border border-[#263246] bg-[#172234] px-4 text-[14px] text-[#f3f7ff] placeholder:text-[#96a4bb]/60 focus:border-[#10b981] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
              Age category *
            </label>
            <div className="relative">
              <select
                value={ageCategory}
                onChange={(e) => setAgeCategory(e.target.value as AgeCategory)}
                className="h-[46px] w-full appearance-none rounded-[10px] border border-[#263246] bg-[#172234] px-4 pr-10 text-[14px] text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
              >
                <option value="">Select age group</option>
                <option value="8-12">8-12 years (Juniors)</option>
                <option value="13-19">13-19 years (Teens)</option>
                <option value="20+">20+ years (Adults)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
              Venue *
            </label>
            <div className="relative">
              <select
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="h-[46px] w-full appearance-none rounded-[10px] border border-[#263246] bg-[#172234] px-4 pr-10 text-[14px] text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
              >
                <option value="">Select a venue</option>
                <option value="Colombo SSC">Colombo SSC</option>
                <option value="Mahanama Ground">Mahanama Ground</option>
                <option value="R Premadasa Ground">R Premadasa Ground</option>
                <option value="Panadura Indoor">Panadura Indoor</option>
                <option value="UOM Playground">UOM Playground</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
              Price *
            </label>
            <div className="flex h-[46px] items-center justify-between rounded-[10px] border border-[#263246] bg-[#172234] px-4 focus-within:border-[#10b981]">
              <input
                type="number"
                min="0"
                step="50"
                value={priceLkr}
                onChange={(e) => setPriceLkr(e.target.value)}
                placeholder="0.00"
                className="w-full bg-transparent text-[14px] text-[#f3f7ff] placeholder:text-[#96a4bb]/60 focus:outline-none"
              />
              <span className="shrink-0 pl-3 text-[13px] text-[#96a4bb]">
                per course
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
              Duration *
            </label>
            <div className="grid grid-cols-4 gap-2">
              {DURATION_OPTIONS.map((opt) => {
                const active = durationMinutes === opt.minutes;
                return (
                  <button
                    key={opt.minutes}
                    type="button"
                    onClick={() => setDurationMinutes(opt.minutes)}
                    className={`h-[46px] rounded-[10px] border text-[13px] font-semibold transition ${
                      active
                        ? 'border-[#10b981] bg-[#10b981] text-[#090d16]'
                        : 'border-[#263246] bg-[#172234] text-[#96a4bb] hover:text-[#f3f7ff]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-w-xs">
          <label className="mb-2 block text-[13px] font-semibold text-[#f3f7ff]">
            Seat Capacity Limit *
          </label>
          <input
            type="number"
            min="1"
            max="60"
            value={maxSeats}
            onChange={(e) => setMaxSeats(e.target.value)}
            className="h-[46px] w-full rounded-[10px] border border-[#263246] bg-[#172234] px-4 text-[14px] text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
          />
        </div>

        <p className="text-[12px] text-[#96a4bb]">* Required fields</p>

        <hr className="border-[#263246]" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] text-[#96a4bb]">
            Review your details before creating the course.
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard/coach/courses')}
              className="rounded-[10px] border border-[#263246] bg-[#172234] px-6 py-2.5 text-[14px] font-semibold text-[#f3f7ff] hover:bg-[#263246]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[10px] bg-[#10b981] px-6 py-2.5 text-[14px] font-semibold text-[#090d16] transition hover:brightness-110"
            >
              Create course
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
