import { ECOSYSTEM_CARDS, type EcosystemRoleCard } from '../data/landing';
import { EcosystemCard } from './EcosystemCard';
import './EcosystemSection.css';

interface EcosystemSectionProps {
  onCardAction: (card: EcosystemRoleCard) => void;
}

export function EcosystemSection({ onCardAction }: EcosystemSectionProps) {
  return (
    <section id="ecosystem" className="ecosystem">
      <h2 className="ecosystem__heading">BUILT FOR THE WHOLE SPORTS ECOSYSTEM</h2>
      <div className="ecosystem__grid">
        {ECOSYSTEM_CARDS.map((card) => (
          <EcosystemCard key={card.id} card={card} onAction={onCardAction} />
        ))}
      </div>
    </section>
  );
}
