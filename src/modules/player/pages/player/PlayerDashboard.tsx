import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import CoachProfileModal from "../../components/player/CoachProfileModal";

import {
  CalendarDays,
  Clock3,
  MapPin,
  TrendingUp,
  Trophy,
  Users,
  Star,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import { useSavedCoaches } from "../../hooks/useSavedCoaches";
import { getRecommendedCoaches } from "../../services/coachService";
import type { Coach } from "../../types/coach";
import { getInitials } from "../../utils/formatters";

const stats = [
  {
    title: "Upcoming Sessions",
    value: "03",
    change: "+8.2% vs previous month",
  },
  {
    title: "Best Coach Match",
    value: "94%",
    change: "Based on your preferences",
  },
  {
    title: "Loyalty Points",
    value: "1,240",
    change: "+120 points this month",
  },
  {
    title: "Club Applications",
    value: "02",
    change: "1 application pending",
  },
];

function PlayerDashboard() {
  const [recommendedCoaches, setRecommendedCoaches] = useState<Coach[]>([]);
  const [isLoadingCoaches, setIsLoadingCoaches] = useState(true);
  const [coachesError, setCoachesError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const { savedCoachIds, toggleSave } = useSavedCoaches();
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadRecommendedCoaches() {
      setIsLoadingCoaches(true);
      setCoachesError(null);

      try {
        const result = await getRecommendedCoaches(3);
        if (!isCancelled) {
          setRecommendedCoaches(result);
        }
      } catch {
        if (!isCancelled) {
          setCoachesError("Unable to load recommended coaches right now.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingCoaches(false);
        }
      }
    }

    void loadRecommendedCoaches();

    return () => {
      isCancelled = true;
    };
  }, [retryCount]);

  const handleToggleSave = toggleSave;

  return (
    <div className="player-dashboard">

      {/* Verification Notice */}
      <section className="player-verification">
        <div className="verification-message">
          <span className="verification-badge">
            ● 2 TASKS PENDING
          </span>

          <p>
            Email and identity verification are required to unlock restricted
            actions.
          </p>
        </div>

        <button type="button" className="verification-button">
          <ShieldCheck size={16} />
          Complete verification
        </button>
      </section>

      {/* Statistics */}
      <section className="player-stats-grid">
        {stats.map((stat, index) => {
          const icons = [CalendarDays, Trophy, Star, Users];
          const Icon = icons[index];

          return (
            <article className="player-stat-card" key={stat.title}>
              <div className="player-stat-top">
                <span className="player-stat-icon">
                  <Icon size={20} />
                </span>

                <TrendingUp
                  size={16}
                  className="player-stat-trend"
                />
              </div>

              <p>{stat.title}</p>
              <h2>{stat.value}</h2>

              <span className="player-stat-description">
                {stat.change}
              </span>
            </article>
          );
        })}
      </section>

      {/* Booking and Loyalty */}
      <section className="player-overview-grid">

        {/* Upcoming Reservations */}
        <article className="player-panel booking-panel">
          <div className="player-section-heading">
            <div>
              <h2>Upcoming Reservations</h2>
              <p>
                Your upcoming training & court reservations
              </p>
            </div>

            <button
              type="button"
              className="player-text-button"
            >
              View All
            </button>
          </div>

          <div className="booking-details">
            <div className="booking-sport">
              <Trophy size={18} />
              <strong>Cricket spin session</strong>
            </div>

            <div className="booking-detail">
              <CalendarDays size={17} />
              <span>24 Nov 2026</span>
            </div>

            <div className="booking-detail">
              <Clock3 size={17} />
              <span>09:00 AM</span>
            </div>

            <div className="booking-detail">
              <MapPin size={17} />
              <span>Bloom Shield Ground</span>
            </div>
          </div>

          <div className="booking-actions">
            <button
              type="button"
              className="booking-reschedule"
            >
              Reschedule
            </button>

            <button
              type="button"
              className="booking-cancel"
            >
              Cancel Booking
            </button>
          </div>
        </article>

        {/* Loyalty Wallet */}
        <article className="player-panel loyalty-panel">
          <div className="player-section-heading">
            <div>
              <h2>Your Loyalty Wallet</h2>
              <p>Silver tier • 5% eligible discount</p>
            </div>
          </div>

          <div className="loyalty-points">
            1,240 points
          </div>

          <div className="loyalty-progress">
            <div className="loyalty-progress-bar">
              <span />
            </div>

            <div className="loyalty-progress-labels">
              <span>Silver</span>
              <span>Gold</span>
            </div>
          </div>

          <button
            type="button"
            className="loyalty-button"
          >
            Explore rewards <ArrowUpRight size={15} />
          </button>
        </article>
      </section>

      {/* Recommended Coaches */}
      <section className="player-panel recommended-panel">
        <div className="player-section-heading">
          <div>
            <h2>Recommended Verified Coaches</h2>
            <p>
              Explainable match: Cricket Spin, Saturday availability and your
              preferred budget.
            </p>
          </div>

          <Link
            to="/player/coaches"
            className="player-outline-button"
          >
            View All <ArrowUpRight size={14} />
          </Link>
        </div>

        {isLoadingCoaches ? (
          <div className="coach-feedback-state" role="status">
            <p>Loading recommended coaches...</p>
          </div>
        ) : coachesError ? (
          <div className="coach-feedback-state error" role="alert">
            <p>{coachesError}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="coach-grid">
            {recommendedCoaches.map((coach) => (
              <article className="coach-card" key={coach.id}>
                <div className="coach-card-top">
                  <div className="coach-avatar">
                    {coach.imageUrl ? (
                      <img
                        src={coach.imageUrl}
                        alt={`${coach.name} profile`}
                      />
                    ) : (
                      <span>{getInitials(coach.name)}</span>
                    )}
                  </div>

                  <span className="coach-match">
                    {coach.matchPercentage}% Match
                  </span>
                </div>

                <h3>{coach.name}</h3>
                <p>{coach.sport} Coach</p>

                <div className="coach-rating">
                  <Star size={14} fill="currentColor" />
                  <span>{coach.rating.toFixed(1)}</span>

                  {coach.verified && (
                    <span className="coach-verified">
                      <ShieldCheck size={13} />
                      Verified
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="coach-profile-button"
                  onClick={() => setSelectedCoach(coach)}
                >
                  View Profile <ArrowUpRight size={14} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Reusable Coach Profile Modal */}
      <CoachProfileModal
        coach={selectedCoach}
        isSaved={
          selectedCoach ? savedCoachIds.includes(selectedCoach.id) : false
        }
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedCoach(null)}
      />

    </div>
  );
}

export default PlayerDashboard;