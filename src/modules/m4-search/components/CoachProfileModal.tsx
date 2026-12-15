import { Award, Bookmark, Calendar, CheckCircle2, MapPin, X } from 'lucide-react';
import type { ScoredCoach } from '../types';
import { RankingBreakdown } from './RankingBreakdown';

interface CoachProfileModalProps {
  coach: ScoredCoach | null;
  saved: boolean;
  onToggleSave: (coachId: string) => void;
  onClose: () => void;
  onProceedToBooking: (coach: ScoredCoach) => void;
}

export function CoachProfileModal({
  coach,
  saved,
  onToggleSave,
  onClose,
  onProceedToBooking,
}: CoachProfileModalProps) {
  if (!coach) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${coach.name} profile`}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#10b981]/70 bg-[#111828] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg border border-[#263246] bg-[#172234] p-2 text-[#96a4bb] hover:text-[#f3f7ff]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={coach.avatarUrl}
            alt={coach.name}
            className="h-20 w-20 rounded-full border border-[#263246] object-cover"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-[#f3f7ff]">{coach.name}</h2>
              <span className="rounded bg-[#10b981] px-2 py-0.5 text-xs font-bold text-[#090d16]">
                {coach.rating.toFixed(1)}/5 ({coach.reviewCount})
              </span>
              {coach.verifiedNic && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#10b981]/40 bg-[#10b981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10b981]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  NIC Verified
                </span>
              )}
            </div>
            <p className="text-sm text-[#96a4bb]">{coach.headline}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#96a4bb]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#10b981]" />
                {coach.location} ({coach.distanceKm.toFixed(1)} km)
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#10b981]" />
                Next: {coach.nextAvailableSlot}
              </span>
            </div>
          </div>
        </div>

        {/* Bio & Tags */}
        <div className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed text-[#f3f7ff]/90">{coach.bio}</p>

          <div className="flex flex-wrap gap-2">
            {coach.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#10b981]/40 bg-[#10b981]/10 px-3 py-1 text-xs font-semibold text-[#10b981]"
              >
                {skill}
              </span>
            ))}
            {coach.subSkills.map((sub) => (
              <span
                key={sub}
                className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-1 text-xs font-medium text-[#96a4bb]"
              >
                {sub}
              </span>
            ))}
          </div>

          {/* Certifications */}
          <div className="rounded-xl border border-[#263246] bg-[#172234] p-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#96a4bb]">
              <Award className="h-4 w-4 text-[#10b981]" />
              <span>Qualifications & Fees</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {coach.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-md bg-[#090d16] px-2.5 py-1 text-xs text-[#f3f7ff]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[#10b981]">
                  LKR {coach.hourlyFeeLkr.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#96a4bb]">
                  {coach.sessionDuration} · {coach.sessionFormat}
                </div>
              </div>
            </div>
          </div>

          <RankingBreakdown
            matchScore={coach.matchScore}
            reasons={coach.rankingReasons}
          />
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#263246] pt-4">
          <button
            type="button"
            onClick={() => onToggleSave(coach.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
              saved
                ? 'border-[#10b981] bg-[#10b981]/15 text-[#10b981]'
                : 'border-[#263246] bg-[#172234] text-[#f3f7ff] hover:border-[#10b981]/60'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#10b981]' : ''}`} />
            <span>{saved ? 'Saved in Shortlist' : 'Save Coach'}</span>
          </button>

          <button
            type="button"
            onClick={() => onProceedToBooking(coach)}
            className="inline-flex items-center justify-center rounded-lg bg-[#10b981] px-6 py-2.5 text-sm font-bold text-[#090d16] transition hover:bg-[#14cf91]"
          >
            Proceed to Book Session →
          </button>
        </div>
      </div>
    </div>
  );
}
