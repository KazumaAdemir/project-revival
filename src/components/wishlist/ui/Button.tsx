import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/wishlist-utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, asChild = false, children, ...props }, ref) => {
    const baseClasses = 'nb-btn';
    const variantClasses = {
      primary: 'nb-btn-primary',
      secondary: 'nb-btn-secondary',
      accent: 'nb-btn-accent',
      success: 'nb-btn-success',
      warning: 'nb-btn-warning',
      outline: 'nb-btn-outline',
      ghost: 'nb-btn-ghost',
    };
    const sizeClasses = {
      sm: 'nb-btn-sm',
      md: 'nb-btn-md',
      lg: 'nb-btn-lg',
    };

    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {asChild ? children : <>
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <circle className="opacity-75" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="30" strokeDashoffset="10" />
          </svg>
        )}
        {children}
        </>}
      </Comp>
    );
  }
);

Button.displayName = 'Button';