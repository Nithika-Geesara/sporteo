import React from 'react';
import type { KpiStat } from '../../types/venue-dashboard';

interface KpiCardsRowProps {
  stats: KpiStat[];
}

export function KpiCardsRow({ stats }: KpiCardsRowProps) {
  return (
    <section aria-label="Key performance metrics" className="sporteo-kpi-grid">
      {stats.map((stat) => (
        <div key={stat.id} className="sporteo-kpi-card">
          <p className="sporteo-kpi-label">{stat.label}</p>
          <p className="sporteo-kpi-value">{stat.value}</p>
          <p className="sporteo-kpi-delta">{stat.delta}</p>
        </div>
      ))}
    </section>
  );
}
