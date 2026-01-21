import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center font-medium transition-all duration-200 uppercase tracking-wide',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    'disabled:pointer-events-none disabled:opacity-50',
                    // Variants - CasaMarbella blue theme
                    {
                        'bg-[#005fa3] text-white hover:bg-[#003b64] focus-visible:ring-[#005fa3]':
                            variant === 'primary',
                        'bg-[#f8fbff] text-[#005fa3] hover:bg-blue-100 focus-visible:ring-[#005fa3]':
                            variant === 'secondary',
                        'border-2 border-[#005fa3] bg-transparent text-[#005fa3] hover:bg-[#005fa3] hover:text-white focus-visible:ring-[#005fa3]':
                            variant === 'outline',
                        'bg-transparent text-[#005fa3] hover:bg-[#f8fbff] focus-visible:ring-[#005fa3]':
                            variant === 'ghost',
                    },
                    // Sizes - adjusted for better mobile/desktop
                    {
                        'h-9 px-4 text-xs sm:text-sm': size === 'sm',
                        'h-11 px-5 sm:px-6 text-sm sm:text-base': size === 'md',
                        'h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-lg': size === 'lg',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
