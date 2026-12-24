import { ECOSYSTEM_CARDS } from '../../data/landing';
import { EcosystemCard } from './EcosystemCard';

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="mx-auto mt-[96px] w-full max-w-[1280px] px-6 xl:mt-[160px] xl:pl-[86px] xl:pr-[76px]"
    >
      <h2 className="text-[22px] font-semibold leading-[27px] text-accent">
        BUILT FOR THE WHOLE SPORTS ECOSYSTEM
      </h2>
      <div className="mt-[32px] grid grid-cols-1 gap-[20px] min-[561px]:grid-cols-2 lg:grid-cols-4 xl:p-[10px]">
        {ECOSYSTEM_CARDS.map((card) => (
          <EcosystemCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
