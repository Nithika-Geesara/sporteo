import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Clock } from "lucide-react";

interface PlayerSectionPlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
  plannedFeatures: string[];
  primaryAction?: {
    label: string;
    to: string;
  };
}

function PlayerSectionPlaceholder({
  title,
  description,
  icon: Icon,
  plannedFeatures,
  primaryAction = { label: "Back to Dashboard", to: "/player/dashboard" },
}: PlayerSectionPlaceholderProps) {
  return (
    <div className="player-coaches-page">
      <section className="player-placeholder-panel">
        <div className="player-placeholder-icon">
          <Icon size={28} />
        </div>

        <span className="player-placeholder-badge">
          <Clock size={12} />
          In Development
        </span>

        <h1>{title}</h1>
        <p className="player-placeholder-description">{description}</p>

        <div className="player-placeholder-features">
          <h2>Planned Capabilities</h2>
          <ul>
            {plannedFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="player-placeholder-actions">
          <Link to={primaryAction.to} className="player-outline-button">
            {primaryAction.label} <ArrowUpRight size={14} />
          </Link>

          <Link to="/player/coaches" className="player-secondary-link">
            Browse Verified Coaches
          </Link>
        </div>
      </section>
    </div>
  );
}

export default PlayerSectionPlaceholder;
