import {
  ArrowUpRight,
  Bookmark,
  CalendarPlus,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

import type { Coach } from "../../types/coach";
import {
  formatDuration,
  formatLKR,
  getInitials,
  getStartingPackage,
} from "../../utils/formatters";

export interface CoachCardProps {
  coach: Coach;
  isSaved: boolean;
  onToggleSave: (coachId: string) => void;
  onViewProfile: (coach: Coach) => void;
  onBookSession: (coachId: string) => void;
}

function CoachCard({
  coach,
  isSaved,
  onToggleSave,
  onViewProfile,
  onBookSession,
}: CoachCardProps) {
  const startingPackage = getStartingPackage(coach.sessionPackages);

  return (
    <article className="player-coach-card">
      <div className="player-coach-card-top">
        <div className="player-coach-photo">
          {coach.imageUrl ? (
            <img src={coach.imageUrl} alt={`${coach.name} profile`} />
          ) : (
            <span>{getInitials(coach.name)}</span>
          )}
        </div>

        <div className="player-coach-identity">
          <h3>{coach.name}</h3>
          <span>{coach.sport} Coach</span>
          <span className="player-coach-match">
            {coach.matchPercentage}% Match
          </span>
        </div>

        <button
          type="button"
          className={`player-coach-bookmark ${isSaved ? "saved" : ""}`}
          aria-label={
            isSaved
              ? `Remove ${coach.name} from saved coaches`
              : `Save ${coach.name}`
          }
          aria-pressed={isSaved}
          onClick={() => onToggleSave(coach.id)}
        >
          <Bookmark size={15} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="player-coach-meta">
        <span>
          <Star size={12} fill="currentColor" aria-hidden="true" />
          {coach.rating.toFixed(1)}
        </span>

        {coach.verified && (
          <span>
            <ShieldCheck size={12} aria-hidden="true" />
            Verified
          </span>
        )}

        <span>{coach.experience} yrs exp</span>

        <span>
          <MapPin size={12} aria-hidden="true" />
          {coach.location} ({coach.distanceKm.toFixed(1)} km)
        </span>
      </div>

      <div className="player-coach-card-footer">
        <span>
          {startingPackage ? (
            <>
              {formatLKR(startingPackage.price)}{" "}
              <small>
                from / {formatDuration(startingPackage.durationMinutes)}
              </small>
            </>
          ) : (
            <small>Packages unavailable</small>
          )}
        </span>

        <div className="player-coach-card-actions">
          <button type="button" onClick={() => onViewProfile(coach)}>
            View Profile <ArrowUpRight size={12} aria-hidden="true" />
          </button>

          {startingPackage && (
            <button
              type="button"
              className="player-coach-book-btn"
              onClick={() => onBookSession(coach.id)}
              aria-label={`Request session with ${coach.name}`}
            >
              <CalendarPlus size={12} aria-hidden="true" />
              Book
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default CoachCard;
