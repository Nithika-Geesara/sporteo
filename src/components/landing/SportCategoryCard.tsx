import { Link } from 'react-router-dom';
import type { SportCategoryItem } from '../../data/landing';

interface SportCategoryCardProps {
  category: SportCategoryItem;
}

export function SportCategoryCard({ category }: SportCategoryCardProps) {
  return (
    <Link
      to={category.to}
      className="flex h-[117px] w-full flex-col items-center justify-center gap-[15px] rounded-[16px] border border-dark-secondary bg-surface-card px-[30px] py-[15px] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
    >
      <img
        src={category.icon}
        alt=""
        width={30}
        height={30}
        className="pointer-events-none h-[30px] w-[30px] shrink-0 object-contain"
      />
      <span className="text-[20px] font-medium leading-normal text-white">
        {category.name}
      </span>
    </Link>
  );
}
