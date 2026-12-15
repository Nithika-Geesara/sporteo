import type { SportCategoryItem } from '../data/landing';
import './SportCategoryCard.css';

interface SportCategoryCardProps {
  category: SportCategoryItem;
  onSelect: (category: SportCategoryItem) => void;
}

export function SportCategoryCard({ category, onSelect }: SportCategoryCardProps) {
  return (
    <button
      type="button"
      className="sport-card"
      onClick={() => onSelect(category)}
    >
      <img
        src={category.icon}
        alt=""
        width={30}
        height={30}
        className="sport-card__icon"
      />
      <span className="sport-card__name">{category.name}</span>
    </button>
  );
}
