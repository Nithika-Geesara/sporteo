import { useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CoachCard } from '../components/CoachCard';
import { CoachProfileModal } from '../components/CoachProfileModal';
import { useM4State } from '../context/M4StateContext';
import {
  INITIAL_COACHES,
  LOCATION_OPTIONS,
  SPORT_OPTIONS,
  SPORT_SKILLS_MAP,
  SUB_SKILLS_MAP,
} from '../data/mockCoaches';
import { filterAndRankCoaches } from '../services/coachService';
import type {
  AvailabilityFilter,
  CoachSearchFilters,
  ScoredCoach,
  SortOption,
  SportCategory,
} from '../types';

const SORT_LABELS: Record<SortOption, string> = {
  highest_rated: 'Highest Rated',
  best_match: 'Best Match',
  lowest_fee: 'Lowest Fee',
  nearest: 'Nearest First',
};

const PAGE_SIZE = 4;

export function DiscoverCoachPage() {
  const { globalSearchQuery, setGlobalSearchQuery, isCoachSaved, toggleSaveCoach } =
    useM4State();

  const [sportDropdownOpen, setSportDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [hasSearchedSport, setHasSearchedSport] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedCoach, setSelectedCoach] = useState<ScoredCoach | null>(null);
  const [bookingToast, setBookingToast] = useState<string | null>(null);

  const [filters, setFilters] = useState<CoachSearchFilters>({
    sport: '',
    selectedSkill: '',
    selectedSubSkill: '',
    searchQuery: '',
    maxFeeLkr: null,
    location: 'All Locations',
    availability: 'any',
    sortBy: 'highest_rated',
  });

  const sportRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (sportRef.current && !sportRef.current.contains(e.target as Node)) {
        setSportDropdownOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const effectiveFilters = useMemo<CoachSearchFilters>(
    () => ({ ...filters, searchQuery: globalSearchQuery }),
    [filters, globalSearchQuery],
  );

  const rankedCoaches = useMemo(
    () => filterAndRankCoaches(INITIAL_COACHES, effectiveFilters),
    [effectiveFilters],
  );

  const activeSkills = filters.sport ? SPORT_SKILLS_MAP[filters.sport] : [];
  const activeSubSkills = filters.selectedSkill
    ? SUB_SKILLS_MAP[filters.selectedSkill] ?? []
    : [];

  const handleSelectSport = (sport: SportCategory | '') => {
    setFilters((prev) => ({
      ...prev,
      sport,
      selectedSkill: '',
      selectedSubSkill: '',
    }));
    setSportDropdownOpen(false);
    setHasSearchedSport(Boolean(sport));
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchClick = () => {
    if (filters.sport) {
      setHasSearchedSport(true);
    }
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectSkill = (skill: string) => {
    setFilters((prev) => ({
      ...prev,
      selectedSkill: prev.selectedSkill === skill ? '' : skill,
      selectedSubSkill: '',
    }));
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectSubSkill = (subSkill: string) => {
    setFilters((prev) => ({
      ...prev,
      selectedSubSkill: prev.selectedSubSkill === subSkill ? '' : subSkill,
    }));
    setVisibleCount(PAGE_SIZE);
  };

  const resetAllFilters = () => {
    setGlobalSearchQuery('');
    setFilters({
      sport: '',
      selectedSkill: '',
      selectedSubSkill: '',
      searchQuery: '',
      maxFeeLkr: null,
      location: 'All Locations',
      availability: 'any',
      sortBy: 'highest_rated',
    });
    setHasSearchedSport(false);
    setVisibleCount(PAGE_SIZE);
  };

  const handleProceedToBooking = (coach: ScoredCoach) => {
    setSelectedCoach(null);
    setBookingToast(
      `Ready to book ${coach.name} (${coach.nextAvailableSlot}). Hand-off target: Module 2 Scheduling & Module 5 Checkout.`,
    );
    setTimeout(() => setBookingToast(null), 5000);
  };

  const visibleCoaches = rankedCoaches.slice(0, visibleCount);
  const hasMore = visibleCount < rankedCoaches.length;

  const resultsHeading = filters.sport
    ? `Top ${filters.sport} Coaches${
        filters.selectedSkill ? ` · ${filters.selectedSkill}` : ''
      }${filters.selectedSubSkill ? ` · ${filters.selectedSubSkill}` : ''}`
    : 'Top Rated Coaches';

  return (
    <div className="space-y-6 pb-20">
      {/* Booking Hand-off Toast */}
      {bookingToast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#10b981] bg-[#10b981]/15 px-4 py-3 text-sm text-[#f3f7ff]">
          <span>{bookingToast}</span>
          <button
            type="button"
            onClick={() => setBookingToast(null)}
            className="text-[#96a4bb] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search Controls Row matching Figma 316:136 */}
      <div className="flex flex-wrap items-center gap-4">
        <div ref={sportRef} className="relative">
          <button
            type="button"
            onClick={() => setSportDropdownOpen((o) => !o)}
            className="flex h-[48px] w-[280px] items-center justify-between rounded-[12px] border border-[#263246] bg-[#172234] px-4 text-[16px] font-semibold text-[#f3f7ff] transition hover:border-[#10b981]/70"
          >
            <span>{filters.sport || 'Select Sport'}</span>
            <img
              src="/assets/m4/chevron-down.svg"
              alt=""
              width={24}
              height={24}
              className={`h-6 w-6 transition-transform ${
                sportDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {sportDropdownOpen && (
            <div className="absolute left-0 top-[56px] z-30 w-[280px] rounded-[12px] border border-[#263246] bg-[#172234] p-1.5 shadow-2xl">
              {SPORT_OPTIONS.map((sport) => {
                const active = filters.sport === sport;
                return (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => handleSelectSport(sport)}
                    className={`flex h-[46px] w-full items-center rounded-[6px] px-4 text-left text-[15px] font-semibold transition ${
                      active
                        ? 'bg-[#05594a] text-[#f3f7ff]'
                        : 'text-[#f3f7ff] hover:bg-[#111827]'
                    }`}
                  >
                    {sport}
                  </button>
                );
              })}
              {filters.sport && (
                <button
                  type="button"
                  onClick={() => handleSelectSport('')}
                  className="mt-1 flex h-[40px] w-full items-center rounded-[6px] border-t border-[#263246] px-4 text-left text-xs font-medium text-[#96a4bb] hover:text-white"
                >
                  Clear Sport Filter
                </button>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSearchClick}
          className="inline-flex h-[40px] min-w-[108px] items-center justify-center rounded-[8px] bg-[#10b981] px-6 text-[15px] font-semibold text-[#090d16] transition hover:bg-[#14cf91]"
        >
          Search
        </button>

        <button
          type="button"
          onClick={() => setShowAdvancedFilters((v) => !v)}
          className={`inline-flex h-[40px] items-center gap-2 rounded-[8px] border px-4 text-sm font-medium transition ${
            showAdvancedFilters ||
            filters.location !== 'All Locations' ||
            filters.maxFeeLkr !== null ||
            filters.availability !== 'any'
              ? 'border-[#10b981] bg-[#10b981]/15 text-[#10b981]'
              : 'border-[#263246] bg-[#172234] text-[#96a4bb] hover:text-[#f3f7ff]'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>More Filters</span>
        </button>

        {(filters.sport ||
          filters.selectedSkill ||
          filters.location !== 'All Locations' ||
          filters.maxFeeLkr !== null ||
          filters.availability !== 'any' ||
          globalSearchQuery) && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-medium text-[#96a4bb] underline underline-offset-4 hover:text-[#f3f7ff]"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Multi-Filter Bar (Fee, Location, Availability) */}
      {showAdvancedFilters && (
        <div className="grid gap-4 rounded-2xl border border-[#263246] bg-[#111827] p-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#96a4bb]">
              Location
            </label>
            <select
              value={filters.location}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, location: e.target.value }))
              }
              className="h-10 w-full rounded-lg border border-[#263246] bg-[#172234] px-3 text-sm text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            >
              {LOCATION_OPTIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#96a4bb]">
              Max Hourly Fee (LKR)
            </label>
            <select
              value={filters.maxFeeLkr ?? ''}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  maxFeeLkr: e.target.value ? Number(e.target.value) : null,
                }))
              }
              className="h-10 w-full rounded-lg border border-[#263246] bg-[#172234] px-3 text-sm text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            >
              <option value="">Any Budget</option>
              <option value="3500">Up to LKR 3,500</option>
              <option value="4500">Up to LKR 4,500</option>
              <option value="5500">Up to LKR 5,500</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#96a4bb]">
              Availability
            </label>
            <select
              value={filters.availability}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  availability: e.target.value as AvailabilityFilter,
                }))
              }
              className="h-10 w-full rounded-lg border border-[#263246] bg-[#172234] px-3 text-sm text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            >
              <option value="any">Any Time</option>
              <option value="today">Available Today</option>
              <option value="weekends">Weekends</option>
              <option value="evenings">Evenings</option>
            </select>
          </div>
        </div>
      )}

      {/* Helper prompt OR Progressive Skills + Sub-skill Variance selectors */}
      {!hasSearchedSport && !filters.sport ? (
        <p className="text-sm font-medium text-[#96a4bb]">
          Choose a sport, then Search. Select a skill to find your best match.
        </p>
      ) : (
        <div className="space-y-4 pt-1">
          <div>
            <p className="mb-3 text-[16px] font-semibold text-[#96a4bb]">
              Skills:
            </p>
            <div className="flex flex-wrap gap-3">
              {activeSkills.map((skill) => {
                const selected = filters.selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleSelectSkill(skill)}
                    className={`inline-flex h-[34px] min-w-[130px] items-center justify-center rounded-[12px] border px-4 text-[14px] font-semibold transition ${
                      selected
                        ? 'border-[#10b981] bg-[#10b981] text-[#090d16]'
                        : 'border-[#263246] bg-[#172234] text-[#96a4bb] hover:border-[#10b981]/60 hover:text-[#f3f7ff]'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-skills / Variations Grid matching Figma 318:501 & 318:793 */}
          {activeSubSkills.length > 0 && (
            <div className="pl-2 sm:pl-8">
              <div className="grid max-w-md grid-cols-2 gap-3">
                {activeSubSkills.map((subSkill) => {
                  const selected = filters.selectedSubSkill === subSkill;
                  return (
                    <button
                      key={subSkill}
                      type="button"
                      onClick={() => handleSelectSubSkill(subSkill)}
                      className={`inline-flex h-[32px] items-center justify-center rounded-[12px] border px-3 text-[13px] font-semibold transition ${
                        selected
                          ? 'border-[#10b981] bg-[#10b981] text-white'
                          : 'border-[#172234] bg-[#263246] text-[#96a4bb] hover:border-[#10b981]/60 hover:text-[#f3f7ff]'
                      }`}
                    >
                      {subSkill}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Header matching Figma 316:161 & 318:530 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-3">
          <h2 className="text-[20px] font-bold text-[#f3f7ff]">
            {resultsHeading}
          </h2>
          <span className="rounded-full border border-[#263246] bg-[#111827] px-2.5 py-0.5 text-[11px] font-medium text-[#96a4bb]">
            {rankedCoaches.length} found · &lt;1.0s
          </span>
        </div>

        <div ref={sortRef} className="relative">
          <button
            type="button"
            onClick={() => setSortDropdownOpen((o) => !o)}
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-[14px] hover:bg-[#172234]"
          >
            <span className="font-semibold text-[#96a4bb]">Sort by:</span>
            <span className="font-bold text-[#f3f7ff]">
              {SORT_LABELS[filters.sortBy]}
            </span>
            <img
              src="/assets/m4/chevron-down.svg"
              alt=""
              width={24}
              height={24}
              className="h-5 w-5"
            />
          </button>

          {sortDropdownOpen && (
            <div className="absolute right-0 top-[38px] z-30 w-44 rounded-xl border border-[#263246] bg-[#172234] p-1 shadow-xl">
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, sortBy: option }));
                    setSortDropdownOpen(false);
                  }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                    filters.sortBy === option
                      ? 'bg-[#05594a] text-white'
                      : 'text-[#96a4bb] hover:bg-[#111827] hover:text-white'
                  }`}
                >
                  {SORT_LABELS[option]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Coach Results List */}
      {visibleCoaches.length === 0 ? (
        <div className="rounded-2xl border border-[#263246] bg-[#172234] p-10 text-center">
          <p className="text-base font-semibold text-[#f3f7ff]">
            No coaches match those exact filters.
          </p>
          <p className="mt-1 text-sm text-[#96a4bb]">
            Try clearing a sub-skill or expanding your fee/location filter.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 rounded-lg bg-[#10b981] px-5 py-2 text-sm font-semibold text-[#090d16]"
          >
            Show All Coaches
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleCoaches.map((coach) => (
            <CoachCard
              key={coach.id}
              coach={coach}
              saved={isCoachSaved(coach.id)}
              onToggleSave={toggleSaveCoach}
              onSelectCoach={setSelectedCoach}
              ctaLabel="Book Session"
            />
          ))}
        </div>
      )}

      {/* More>> pagination button matching Figma 318:676 */}
      {hasMore && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex h-[32px] min-w-[107px] items-center justify-center rounded-[8px] border border-[#06b6d4] bg-[#172234] px-4 text-[12px] font-bold text-[#06b6d4] transition hover:bg-[#06b6d4]/15"
          >
            More&gt;&gt;
          </button>
        </div>
      )}

      <CoachProfileModal
        coach={selectedCoach}
        saved={selectedCoach ? isCoachSaved(selectedCoach.id) : false}
        onToggleSave={toggleSaveCoach}
        onClose={() => setSelectedCoach(null)}
        onProceedToBooking={handleProceedToBooking}
      />
    </div>
  );
}
