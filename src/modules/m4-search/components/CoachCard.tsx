import { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, MapPin, Sparkles } from 'lucide-react';
import type { ScoredCoach } from '../types';
import { RankingBreakdown } from './RankingBreakdown';

interface CoachCardProps {
  coach: ScoredCoach;
  saved: boolean;
  onToggleSave: (coachId: string) => void;
  onSelectCoach: (coach: ScoredCoach) => void;
  ctaLabel?: string;
}

export function CoachCard({
  coach,
  saved,
  onToggleSave,
  onSelectCoach,
  ctaLabel = 'Book Session',
}: CoachCardProps) {
  const [showExplain, setShowExplain] = useState(false);

  return (
    <div className="w-full rounded-[16px] border border-[#263246] bg-[#172234] p-5 sm:p-6 transition-colors hover:border-[#10b981]/50">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        {/* Avatar */}
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#263246] bg-[#111827]">
          <img
            src={coach.avatarUrl}
            alt={coach.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Coach Info */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[20px] font-bold leading-tight text-[#f3f7ff]">
              {coach.name}
            </h3>
            <span className="rounded-[4px] bg-[#10b981] px-2 py-0.5 text-[12px] font-bold text-[#090d16]">
              {coach.rating.toFixed(1)}/5
            </span>
            <button
              type="button"
              onClick={() => setShowExplain((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-[#06b6d4]/40 bg-[#06b6d4]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#06b6d4] transition hover:bg-[#06b6d4]/20"
              title="View why this coach is ranked here"
            >
              <Sparkles className="h-3 w-3" />
              <span>{coach.matchScore}% Match</span>
              {showExplain ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </button>
          </div>

          <p className="text-[14px] text-[#96a4bb]">{coach.headline}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex h-[36px] items-center justify-center rounded-[12px] border border-[#263246] bg-[#172234] px-3 text-[13px] font-semibold text-[#96a4bb]">
              {coach.sessionDuration}
            </span>
            <span className="inline-flex h-[36px] items-center justify-center rounded-[12px] border border-[#263246] bg-[#172234] px-3 text-[13px] font-semibold text-[#96a4bb]">
              {coach.sessionFormat}
            </span>
            <span className="inline-flex h-[36px] items-center gap-1.5 rounded-[12px] border border-[#263246] bg-[#111827]/70 px-3 text-[13px] font-semibold text-[#96a4bb]">
              <MapPin className="h-3.5 w-3.5 text-[#10b981]" />
              {coach.location} · LKR {coach.hourlyFeeLkr.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleSave(coach.id)}
            aria-label={saved ? 'Remove from Saved Coaches' : 'Save Coach'}
            title={saved ? 'Saved in shortlist (click to remove)' : 'Save to shortlist'}
            className={`inline-flex h-[48px] w-[48px] items-center justify-center rounded-[10px] border transition ${
              saved
                ? 'border-[#10b981] bg-[#10b981]/15 text-[#10b981]'
                : 'border-[#263246] bg-[#111827] text-[#96a4bb] hover:border-[#10b981]/60 hover:text-[#f3f7ff]'
            }`}
          >
            <Bookmark className={`h-5 w-5 ${saved ? 'fill-[#10b981]' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => onSelectCoach(coach)}
            className="inline-flex h-[48px] min-w-[160px] items-center justify-center rounded-[8px] bg-[#10b981] px-6 text-[15px] font-semibold text-[#090d16] transition hover:bg-[#14cf91] active:scale-[0.99]"
          >
            {ctaLabel}
          </button>
        </div>
      </div>

      {showExplain && (
        <div className="mt-4 pt-4 border-t border-[#263246]">
          <RankingBreakdown
            matchScore={coach.matchScore}
            reasons={coach.rankingReasons}
            compact
          />
        </div>
      )}
    </div>
  );
}
