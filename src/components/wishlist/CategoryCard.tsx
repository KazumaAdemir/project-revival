import { Link } from '@tanstack/react-router';
import { CategoryIcon } from './CategoryIcon';
import { categoryStyle } from '@/lib/category-presentation';
import { cn } from '@/lib/wishlist-utils';

interface CategoryCardProps {
  name: string;
  slug: string;
  color: string;
  icon: string;
  count: number;
  description?: string | undefined;
}

export function CategoryCard({ name, slug, color, icon, count, description }: CategoryCardProps) {

  return (
    <Link
      to="/produtos" search={{ category: slug }}
      className={cn(
        'nb-card relative overflow-hidden p-3 sm:p-6 lg:p-8',
        'group',
        'flex flex-col items-start'
      )}
      aria-label={`Ver produtos da categoria ${name} (${count} itens)`}
    >
      {/* Background accent */}
      <div 
        className={cn(
          'absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-nb',
          ''
        )}
        style={categoryStyle(color)} aria-hidden="true"
      />

      {/* Icon */}
      <div className="relative z-10 w-11 h-11 sm:w-14 sm:h-14 bg-nb-white/90 backdrop-blur-sm rounded-nb flex items-center justify-center shadow-nb group-hover:shadow-nb-lg transition-shadow duration-nb">
        <CategoryIcon icon={icon} className="w-5 h-5 sm:w-7 sm:h-7 text-nb-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 mt-3 sm:mt-4 w-full">
        <h3 className="nb-heading-md mb-2">{name}</h3>
        {description && (
          <p className="nb-body-sm text-nb-black/60 mb-3 sm:mb-4 line-clamp-3">{description}</p>
        )}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="nb-badge font-semibold" style={categoryStyle(color)}>
            {count} {count === 1 ? 'produto' : 'produtos'}
          </span>
          <span className="nb-caption text-nb-black/50 group-hover:text-nb-black transition-colors duration-nb">
            Ver todos →
          </span>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-nb-black/5 rounded-full translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-nb" aria-hidden="true" />
    </Link>
  );
}