import { Sparkles } from 'lucide-react';
import type { RankingReason } from '../types';

interface RankingBreakdownProps {
  matchScore: number;
  reasons: RankingReason[];
  compact?: boolean;
}

export function RankingBreakdown({
  matchScore,
  reasons,
  compact = false,
}: RankingBreakdownProps) {
  return (
    <div
      className={`rounded-xl border border-[#263246] bg-[#090d16]/80 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#10b981]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Explainable Ranking Breakdown</span>
        </div>
        <span className="rounded bg-[#10b981]/15 px-2 py-0.5 text-xs font-bold text-[#10b981]">
          {matchScore}/100 Match
        </span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {reasons.map((reason) => {
          const pct = Math.round((reason.score / reason.maxScore) * 100);
          return (
            <div
              key={reason.label}
              className="rounded-lg border border-[#263246]/80 bg-[#111827]/70 px-3 py-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#f3f7ff]">{reason.label}</span>
                <span className="font-bold text-[#10b981]">
                  {reason.score}/{reason.maxScore}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#263246]">
                <div
                  className="h-full rounded-full bg-[#10b981] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-[#96a4bb]">
                {reason.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
