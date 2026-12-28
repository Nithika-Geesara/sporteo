import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Bookmark,
  CalendarPlus,
  Check,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";

import type { Coach } from "../../types/coach";
import {
  formatDuration,
  formatLKR,
  getInitials,
} from "../../utils/formatters";

interface CoachProfileModalProps {
  coach: Coach | null;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: (coachId: string) => void;
}

function CoachProfileModal({
  coach,
  onClose,
  isSaved = false,
  onToggleSave,
}: CoachProfileModalProps) {
  const navigate = useNavigate();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleRequestSession = () => {
    if (!coach) return;
    const targetPath = `/player/coaches/${coach.id}/book`;
    onClose();
    navigate(targetPath);
  };

  useEffect(() => {
    if (!coach) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [coach, onClose]);

  return (
    <AnimatePresence>
      {coach && (
        <motion.div
          className="coach-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="coach-preview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coach-modal-title"
            aria-describedby="coach-modal-bio"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Accent Banner */}
            <div className="coach-modal-banner">
              <div className="coach-modal-banner-badges">
                <span className="coach-modal-sport-pill">{coach.sport}</span>

                {coach.verified && (
                  <span className="coach-modal-verified-pill">
                    <ShieldCheck size={13} />
                    Verified
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="coach-modal-close"
                aria-label="Close coach profile"
                onClick={onClose}
              >
                <X size={17} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="coach-modal-body">
              {/* Avatar + Primary Identity */}
              <div className="coach-modal-identity">
                <div className="coach-modal-avatar-wrap">
                  <div className="coach-modal-photo">
                    {coach.imageUrl ? (
                      <img
                        src={coach.imageUrl}
                        alt={`${coach.name} profile`}
                      />
                    ) : (
                      <span>{getInitials(coach.name)}</span>
                    )}
                  </div>

                  {coach.verified && (
                    <span
                      className="coach-modal-avatar-check"
                      title="Verified coach"
                      aria-hidden="true"
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>

                <div className="coach-modal-title-group">
                  <h2 id="coach-modal-title">{coach.name}</h2>

                  <p className="coach-modal-subtitle">
                    {coach.sport} Coach
                  </p>

                  <div className="coach-modal-location">
                    <MapPin size={13} />
                    <span>{coach.location}</span>
                    <span className="coach-modal-dot" aria-hidden="true">
                      •
                    </span>
                    <span className="coach-modal-distance">
                      {coach.distanceKm.toFixed(1)} km away
                    </span>
                  </div>
                </div>
              </div>

              {/* 3-Column Metrics */}
              <div className="coach-modal-stats">
                <div className="coach-modal-stat match">
                  <span className="coach-modal-stat-icon">
                    <Sparkles size={15} />
                  </span>
                  <strong>{coach.matchPercentage}%</strong>
                  <span className="coach-modal-stat-label">Match Score</span>
                </div>

                <div className="coach-modal-stat rating">
                  <span className="coach-modal-stat-icon">
                    <Star size={15} fill="currentColor" />
                  </span>
                  <strong>{coach.rating.toFixed(1)}</strong>
                  <span className="coach-modal-stat-label">Player Rating</span>
                </div>

                <div className="coach-modal-stat experience">
                  <span className="coach-modal-stat-icon">
                    <Award size={15} />
                  </span>
                  <strong>{coach.experience} yrs</strong>
                  <span className="coach-modal-stat-label">Experience</span>
                </div>
              </div>

              {/* About */}
              <div className="coach-modal-section">
                <h3>About Coach</h3>
                <p id="coach-modal-bio" className="coach-modal-bio">
                  {coach.bio}
                </p>
              </div>

              {/* Specialties */}
              {coach.specialties.length > 0 && (
                <div className="coach-modal-section">
                  <h3>Focus Areas</h3>
                  <div
                    className="coach-modal-specialties"
                    aria-label="Focus areas"
                  >
                    {coach.specialties.map((specialty) => (
                      <span key={specialty}>{specialty}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Session Packages */}
              <div className="coach-modal-section coach-modal-packages">
                <h3>Session Packages</h3>

                {coach.sessionPackages.length === 0 ? (
                  <p className="coach-modal-bio">
                    No session packages are currently available for this coach.
                  </p>
                ) : (
                  <div className="coach-modal-package-list">
                    {coach.sessionPackages
                      .slice()
                      .sort((a, b) => a.durationMinutes - b.durationMinutes)
                      .map((sessionPackage) => (
                        <div
                          key={sessionPackage.durationMinutes}
                          className="coach-modal-package-item"
                        >
                          <div className="coach-modal-package-duration">
                            <strong>
                              {formatDuration(sessionPackage.durationMinutes)}
                            </strong>
                            <span>1-on-1 Training</span>
                          </div>

                          <strong className="coach-modal-package-price">
                            {formatLKR(sessionPackage.price)}
                          </strong>
                        </div>
                      ))}
                  </div>
                )}
              </div>


              {/* Actions */}
              <div className="coach-modal-actions">
                {onToggleSave && (
                  <button
                    type="button"
                    className={`coach-modal-save-button ${isSaved ? "saved" : ""
                      }`}
                    onClick={() => onToggleSave(coach.id)}
                    aria-pressed={isSaved}
                  >
                    <Bookmark
                      size={16}
                      fill={isSaved ? "currentColor" : "none"}
                    />
                    <span>{isSaved ? "Saved" : "Save"}</span>
                  </button>
                )}

                <button
                  type="button"
                  className="coach-modal-primary-button"
                  onClick={handleRequestSession}
                  disabled={coach.sessionPackages.length === 0}
                >
                  <CalendarPlus size={16} />
                  <span>Request Session</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CoachProfileModal;
