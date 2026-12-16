import React from 'react';
import type { KpiStat } from '../../types/venue-dashboard';

interface KpiCardsRowProps {
  stats: KpiStat[];
}

export function KpiCardsRow({ stats }: KpiCardsRowProps) {
  return (
    <section
      aria-label="Key performance metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="rounded-xl border border-[#1E293B] bg-[#121A2B] px-5 py-4 transition-colors hover:border-[#2A3950]"
        >
          <p className="text-xs font-medium text-slate-400">{stat.label}</p>
          <p className="mt-2.5 text-[28px] leading-tight font-bold tracking-tight text-white">
            {stat.value}
          </p>
          <p className="mt-2.5 text-[11px] font-medium text-[#10B981]">{stat.delta}</p>
        </div>
      ))}
    </section>
  );
}
