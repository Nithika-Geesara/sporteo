import { SPORT_CATEGORIES } from '../../data/landing';
import { SportCategoryCard } from './SportCategoryCard';

export function SportsCategoriesSection() {
  return (
    <section
      id="sports"
      className="mx-auto mt-[48px] w-full max-w-[1280px] px-6 xl:mt-[35px] xl:pl-[86px] xl:pr-[76px]"
    >
      <h2 className="text-[22px] font-semibold leading-[27px] text-accent">
        Sports Categories
      </h2>
      <div className="mt-[25px] grid grid-cols-1 gap-[20px] min-[521px]:grid-cols-2 min-[961px]:grid-cols-4 xl:p-[10px]">
        {SPORT_CATEGORIES.map((category) => (
          <SportCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
