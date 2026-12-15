import type { EcosystemRoleCard } from '../data/landing';
import './EcosystemCard.css';

interface EcosystemCardProps {
  card: EcosystemRoleCard;
  onAction: (card: EcosystemRoleCard) => void;
}

export function EcosystemCard({ card, onAction }: EcosystemCardProps) {
  return (
    <article className="ecosystem-card">
      <div className="ecosystem-card__body">
        <h3 className="ecosystem-card__title">{card.title}</h3>
        <p className="ecosystem-card__description">{card.description}</p>
      </div>
      <button
        type="button"
        className="ecosystem-card__cta"
        onClick={() => onAction(card)}
      >
        {card.ctaLabel}
      </button>
    </article>
  );
}
