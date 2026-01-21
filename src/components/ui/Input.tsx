import { cn } from '@/lib/utils';
import { forwardRef, type InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, id, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={id}
                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2 uppercase tracking-wide"
                    >
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    id={id}
                    className={cn(
                        'w-full px-3 sm:px-4 py-2.5 sm:py-3 border bg-white',
                        'text-sm sm:text-base text-gray-900 placeholder:text-gray-400',
                        'transition-colors duration-200',
                        'focus:outline-none focus:border-[#005fa3] focus:ring-1 focus:ring-[#005fa3]',
                        error
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 hover:border-gray-400',
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-red-600">{error}</p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';

export { Input };
