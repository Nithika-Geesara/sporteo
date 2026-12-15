import { useMemo, useState } from 'react';
import { Bookmark, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CoachCard } from '../components/CoachCard';
import { CoachProfileModal } from '../components/CoachProfileModal';
import { useM4State } from '../context/M4StateContext';
import { INITIAL_COACHES } from '../data/mockCoaches';
import { scoreCoach } from '../services/coachService';
import type { CoachSearchFilters, ScoredCoach } from '../types';

const DEFAULT_FILTERS: CoachSearchFilters = {
  sport: '',
  selectedSkill: '',
  selectedSubSkill: '',
  searchQuery: '',
  maxFeeLkr: null,
  location: 'All Locations',
  availability: 'any',
  sortBy: 'highest_rated',
};

export function SavedCoachesPage() {
  const { savedCoachIds, toggleSaveCoach, isCoachSaved, globalSearchQuery } =
    useM4State();
  const [selectedCoach, setSelectedCoach] = useState<ScoredCoach | null>(null);
  const [bookingToast, setBookingToast] = useState<string | null>(null);

  const savedCoaches = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    return INITIAL_COACHES.filter((c) => savedCoachIds.includes(c.id))
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.sport.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
        );
      })
      .map((c) => scoreCoach(c, DEFAULT_FILTERS));
  }, [savedCoachIds, globalSearchQuery]);

  const handleProceedToBooking = (coach: ScoredCoach) => {
    setSelectedCoach(null);
    setBookingToast(
      `Booking flow opened for ${coach.name} (${coach.nextAvailableSlot}).`,
    );
    setTimeout(() => setBookingToast(null), 4000);
  };

  return (
    <div className="space-y-6 pb-20">
      {bookingToast && (
        <div className="rounded-xl border border-[#10b981] bg-[#10b981]/15 px-4 py-3 text-sm text-[#f3f7ff]">
          {bookingToast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Bookmark className="h-5 w-5 text-[#10b981]" />
          <p className="text-sm text-[#96a4bb]">
            Shortlisted coaches synced with your Module 4 shortlist (
            <span className="font-semibold text-[#f3f7ff]">
              {savedCoaches.length}
            </span>{' '}
            saved)
          </p>
        </div>

        <Link
          to="/coaches"
          className="inline-flex items-center gap-2 rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-xs font-semibold text-[#f3f7ff] transition hover:border-[#10b981]"
        >
          <Search className="h-3.5 w-3.5 text-[#10b981]" />
          <span>Discover More Coaches</span>
        </Link>
      </div>

      {savedCoaches.length === 0 ? (
        <div className="rounded-[16px] border border-[#263246] bg-[#172234] p-12 text-center">
          <Bookmark className="mx-auto mb-3 h-10 w-10 text-[#96a4bb]/60" />
          <h3 className="text-lg font-bold text-[#f3f7ff]">
            No Saved Coaches Yet
          </h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#96a4bb]">
            Bookmark coaches from Discover Coach to compare their match scores,
            fees, and next available slots here.
          </p>
          <Link
            to="/coaches"
            className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[8px] bg-[#10b981] px-6 text-sm font-semibold text-[#090d16] transition hover:bg-[#14cf91]"
          >
            Browse Coaches
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {savedCoaches.map((coach) => (
            <CoachCard
              key={coach.id}
              coach={coach}
              saved={isCoachSaved(coach.id)}
              onToggleSave={toggleSaveCoach}
              onSelectCoach={setSelectedCoach}
              ctaLabel="View Profile"
            />
          ))}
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
