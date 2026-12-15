import { SPORT_CATEGORIES, type SportCategoryItem } from '../data/landing';
import { SportCategoryCard } from './SportCategoryCard';
import './SportsCategoriesSection.css';

interface SportsCategoriesSectionProps {
  onSelectSport: (category: SportCategoryItem) => void;
}

export function SportsCategoriesSection({
  onSelectSport,
}: SportsCategoriesSectionProps) {
  return (
    <section id="sports" className="sports-categories">
      <h2 className="sports-categories__heading">Sports Categories</h2>
      <div className="sports-categories__grid">
        {SPORT_CATEGORIES.map((category) => (
          <SportCategoryCard
            key={category.id}
            category={category}
            onSelect={onSelectSport}
          />
        ))}
      </div>
    </section>
  );
}
