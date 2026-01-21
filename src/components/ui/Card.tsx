import { cn } from '@/lib/utils';
import { type HTMLAttributes, forwardRef } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, hover = false, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-xl bg-white border border-stone-200 overflow-hidden',
                    hover && 'transition-shadow duration-300 hover:shadow-lg',
                    className
                )}
                {...props}
            />
        );
    }
);
Card.displayName = 'Card';

const CardImage = forwardRef<
    HTMLDivElement,
    HTMLAttributes<HTMLDivElement> & { aspectRatio?: string }
>(({ className, aspectRatio = '4/3', ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={cn('relative overflow-hidden', className)}
            style={{ aspectRatio }}
            {...props}
        />
    );
});
CardImage.displayName = 'CardImage';

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn('p-5', className)}
                {...props}
            />
        );
    }
);
CardContent.displayName = 'CardContent';

export { Card, CardImage, CardContent };
