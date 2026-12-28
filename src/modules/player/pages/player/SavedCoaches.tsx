import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Search } from "lucide-react";

import CoachCard from "../../components/player/CoachCard";
import CoachProfileModal from "../../components/player/CoachProfileModal";
import { useSavedCoaches } from "../../hooks/useSavedCoaches";
import { getSavedCoaches } from "../../services/coachService";
import type { Coach } from "../../types/coach";

function SavedCoaches() {
  const navigate = useNavigate();
  const { savedCoachIds, toggleSave } = useSavedCoaches();

  const [savedCoaches, setSavedCoaches] = useState<Coach[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadSavedCoaches() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getSavedCoaches();
        if (!isCancelled) {
          setSavedCoaches(result);
        }
      } catch {
        if (!isCancelled) {
          setError("Unable to load saved coaches right now. Please try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadSavedCoaches();

    return () => {
      isCancelled = true;
    };
  }, [retryCount]);

  // Immediately drop coaches unsaved in this view or in another tab
  const visibleCoaches = savedCoaches.filter((coach) =>
    savedCoachIds.includes(coach.id),
  );

  // If a coach was saved in another tab while this page is open, refresh the list
  useEffect(() => {
    const hasMissingCoach = savedCoachIds.some(
      (id) => !savedCoaches.some((coach) => coach.id === id),
    );
    if (!isLoading && hasMissingCoach) {
      let isCancelled = false;
      void getSavedCoaches()
        .then((result) => {
          if (!isCancelled) {
            setSavedCoaches(result);
          }
        })
        .catch(() => {
          // Keep current list if background sync fails
        });
      return () => {
        isCancelled = true;
      };
    }
  }, [savedCoachIds, savedCoaches, isLoading]);

  const handleBookSession = (coachId: string) => {
    navigate(`/player/coaches/${coachId}/book`);
  };

  return (
    <div className="player-coaches-page">
      <section className="player-coaches-panel">
        <div className="player-coaches-heading">
          <div>
            <h1>Saved Coaches</h1>
            <p>
              Quickly revisit coaches you have bookmarked, compare their
              profiles, and request a session whenever you are ready.
            </p>
          </div>

          <span className="coach-result-count">
            {isLoading
              ? "Loading..."
              : `${visibleCoaches.length} ${visibleCoaches.length === 1 ? "Coach" : "Coaches"}`}
          </span>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="coach-feedback-state" role="status">
            <p>Loading saved coaches...</p>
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
        ) : visibleCoaches.length === 0 ? (
          <div className="coach-empty-state">
            <Heart size={36} aria-hidden="true" />
            <h3>No saved coaches yet</h3>
            <p>
              Bookmark coaches from the Find Coaches directory to keep your
              favorites handy for quick comparison and booking.
            </p>
            <Link to="/player/coaches" className="coach-empty-action-link">
              <Search size={15} aria-hidden="true" />
              Find Coaches
            </Link>
          </div>
        ) : (
          <div className="player-coach-grid">
            {visibleCoaches.map((coach) => (
              <CoachCard
                key={coach.id}
                coach={coach}
                isSaved={savedCoachIds.includes(coach.id)}
                onToggleSave={toggleSave}
                onViewProfile={setSelectedCoach}
                onBookSession={handleBookSession}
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

export default SavedCoaches;
