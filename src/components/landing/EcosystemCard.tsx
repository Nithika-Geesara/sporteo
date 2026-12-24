import { Link } from 'react-router-dom';
import type { EcosystemRoleCard } from '../../data/landing';

interface EcosystemCardProps {
  card: EcosystemRoleCard;
}

export function EcosystemCard({ card }: EcosystemCardProps) {
  return (
    <article className="flex h-[175px] flex-col justify-between rounded-[16px] border border-dark-secondary bg-surface-card pt-[38px] pr-[25px] pb-[23px] pl-[27.5px] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">
      <div className="flex flex-col gap-[7px]">
        <h3 className="text-[17px] font-medium leading-normal text-text-main">
          {card.title}
        </h3>
        <p className="text-[12px] font-normal leading-normal text-text-muted">
          {card.description}
        </p>
      </div>

      <Link
        to={card.to}
        className="flex h-[30px] w-full items-center justify-center rounded-[8px] border border-accent bg-button-fill px-[10px] py-[9px] text-[11px] font-bold leading-none whitespace-nowrap text-accent transition-colors duration-200 hover:bg-accent hover:text-dark-primary"
      >
        {card.ctaLabel}
      </Link>
    </article>
  );
}
