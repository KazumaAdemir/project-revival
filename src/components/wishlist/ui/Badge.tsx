import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/wishlist-utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'category' | 'status';
  category?: string | undefined;
  status?: string | undefined;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', category, status, children, ...props }, ref) => {
    const baseClasses = 'nb-badge';
    
    let variantClasses = '';
    if (variant === 'category' && category) {
      variantClasses = `nb-badge-${category}`;
    } else if (variant === 'status' && status) {
      variantClasses = `nb-status-${status}`;
    }

    return (
      <span
        ref={ref}
        className={cn(baseClasses, variantClasses, className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';