import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";

import CoachCard from "../../components/player/CoachCard";
import CoachProfileModal from "../../components/player/CoachProfileModal";
import {
  ALL_SPORTS_FILTER,
  SPORT_FILTER_OPTIONS,
  type SportFilterValue,
} from "../../constants/sports";
import { useSavedCoaches } from "../../hooks/useSavedCoaches";
import { getCoaches } from "../../services/coachService";
import type { Coach, CoachSortOption } from "../../types/coach";

const SORT_OPTIONS: { value: CoachSortOption; label: string }[] = [
  { value: "match", label: "Best Match" },
  { value: "near", label: "Nearest" },
  { value: "rating", label: "Highest Rating" },
  { value: "name", label: "Name (A–Z)" },
];

function FindCoaches() {
  const navigate = useNavigate();
  const { savedCoachIds, toggleSave } = useSavedCoaches();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] =
    useState<SportFilterValue>(ALL_SPORTS_FILTER);
  const [sortBy, setSortBy] = useState<CoachSortOption>("match");

  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadCoaches() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getCoaches({
          searchTerm,
          sport: selectedSport,
          sortBy,
        });
        if (!isCancelled) {
          setCoaches(result);
        }
      } catch {
        if (!isCancelled) {
          setError("Unable to load coaches right now. Please try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadCoaches();

    return () => {
      isCancelled = true;
    };
  }, [searchTerm, selectedSport, sortBy, retryCount]);

  const hasActiveFilters =
    searchTerm.trim().length > 0 || selectedSport !== ALL_SPORTS_FILTER;

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedSport(ALL_SPORTS_FILTER);
    setSortBy("match");
  };

  return (
    <div className="player-coaches-page">
      <section className="player-coaches-panel">
        <div className="player-coaches-heading">
          <div>
            <h1>Find Verified Sports Coaches</h1>
            <p>
              Search by name, sport, or location. Compare fixed session packages
              and request a booking directly with your chosen coach.
            </p>
          </div>

          <span className="coach-result-count">
            {isLoading
              ? "Loading..."
              : `${coaches.length} ${coaches.length === 1 ? "Coach" : "Coaches"}`}
          </span>
        </div>

        {/* Search & Filters */}
        <div className="coach-filter-bar">
          <div className="coach-filter-group">
            <label htmlFor="coach-sport-filter">Sport</label>
            <select
              id="coach-sport-filter"
              className="coach-filter-select"
              value={selectedSport}
              onChange={(event) =>
                setSelectedSport(event.target.value as SportFilterValue)
              }
            >
              {SPORT_FILTER_OPTIONS.map((sportOption) => (
                <option key={sportOption} value={sportOption}>
                  {sportOption}
                </option>
              ))}
            </select>
          </div>

          <div className="coach-filter-group">
            <label htmlFor="coach-sort-select">Sort By</label>
            <div className="coach-select-wrapper">
              <SlidersHorizontal size={14} aria-hidden="true" />
              <select
                id="coach-sort-select"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as CoachSortOption)
                }
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="coach-filter-group">
            <label htmlFor="coach-search-input">Search</label>
            <div className="coach-search-box">
              <Search size={15} aria-hidden="true" />
              <input
                id="coach-search-input"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by coach name, sport, or location..."
              />
              {searchTerm.length > 0 && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchTerm("")}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="coach-results-info">
          <span>
            Showing <strong>{coaches.length}</strong>{" "}
            {coaches.length === 1 ? "coach" : "coaches"}
            {selectedSport !== ALL_SPORTS_FILTER ? ` in ${selectedSport}` : ""}
            {searchTerm.trim() ? ` matching "${searchTerm.trim()}"` : ""}
          </span>

          <span className="coach-demo-label">
            Demo directory • Mock data until AWS AppSync API is connected
          </span>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="coach-feedback-state" role="status">
            <p>Loading coaches...</p>
          </div>
        ) : error ? (
          <div className="coach-feedback-state error" role="alert">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Try again
            </button>
          </div>
        ) : coaches.length === 0 ? (
          <div className="coach-empty-state">
            <Search size={36} aria-hidden="true" />
            <h3>
              {searchTerm.trim()
                ? "No coaches match your search"
                : "No coaches available"}
            </h3>
            <p>
              {hasActiveFilters
                ? "Try adjusting your search term or selecting a different sport."
                : "Check back soon as more verified coaches join Sporteo."}
            </p>
            {hasActiveFilters && (
              <button type="button" onClick={handleResetFilters}>
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="player-coach-grid">
            {coaches.map((coach) => (
              <CoachCard
                key={coach.id}
                coach={coach}
                isSaved={savedCoachIds.includes(coach.id)}
                onToggleSave={toggleSave}
                onViewProfile={setSelectedCoach}
                onBookSession={(coachId) =>
                  navigate(`/player/coaches/${coachId}/book`)
                }
              />
            ))}
          </div>
        )}
      </section>

      <CoachProfileModal
        coach={selectedCoach}
        isSaved={
          selectedCoach ? savedCoachIds.includes(selectedCoach.id) : false
        }
        onToggleSave={toggleSave}
        onClose={() => setSelectedCoach(null)}
      />
    </div>
  );
}

export default FindCoaches;
