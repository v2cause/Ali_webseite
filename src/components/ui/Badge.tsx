import { cn } from '@/lib/utils';
import { type HTMLAttributes, forwardRef } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'primary' | 'accent' | 'success';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = 'default', ...props }, ref) => {
        return (
            <span
                ref={ref}
                className={cn(
                    'inline-flex items-center px-3 py-1 text-xs font-medium rounded-full',
                    {
                        'bg-stone-100 text-stone-800': variant === 'default',
                        'bg-stone-900 text-white': variant === 'primary',
                        'bg-amber-100 text-amber-800': variant === 'accent',
                        'bg-emerald-100 text-emerald-800': variant === 'success',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Badge.displayName = 'Badge';

export { Badge };
