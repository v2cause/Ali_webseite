import { cn } from '@/lib/utils';
import { forwardRef, type TextareaHTMLAttributes } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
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
                <textarea
                    ref={ref}
                    id={id}
                    className={cn(
                        'w-full px-3 sm:px-4 py-2.5 sm:py-3 border bg-white min-h-[100px] sm:min-h-[120px] resize-y',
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
Textarea.displayName = 'Textarea';

export { Textarea };
