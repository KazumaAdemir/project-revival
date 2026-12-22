import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { useCatalog } from '@/lib/catalog';
import { categoryStyle, findCategory } from '@/lib/category-presentation';
import { cn } from '@/lib/wishlist-utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'category' | 'status';
  category?: string | undefined;
  status?: string | undefined;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', category, status, children, ...props }, ref) => {
    const { categoriesData } = useCatalog();
    const entry = category ? findCategory(categoriesData, category) : undefined;
    const baseClasses = 'nb-badge';
    
    let variantClasses = '';
    if (variant === 'category' && category) {
      variantClasses = ''; 
    } else if (variant === 'status' && status) {
      variantClasses = `nb-status-${status}`;
    }

    return (
      <span
        ref={ref}
        className={cn(baseClasses, variantClasses, className)}
        {...props}
        style={variant === 'category' ? { ...categoryStyle(entry?.color), ...props.style } : props.style}
      >
        {variant === 'category' && typeof children === 'string' && children === category ? entry?.name || category : children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';