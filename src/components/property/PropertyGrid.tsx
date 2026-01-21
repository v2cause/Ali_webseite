import type { Property } from '@/types';
import { PropertyCard } from './PropertyCard';
import { cn } from '@/lib/utils';

interface PropertyGridProps {
    properties: Property[];
    columns?: 2 | 3 | 4;
    className?: string;
}

export function PropertyGrid({
    properties,
    columns = 3,
    className,
}: PropertyGridProps) {
    return (
        <div
            className={cn(
                'grid gap-4 sm:gap-6',
                {
                    'grid-cols-1 sm:grid-cols-2': columns === 2,
                    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3': columns === 3,
                    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4': columns === 4,
                },
                className
            )}
        >
            {properties.map((property, index) => (
                <PropertyCard
                    key={property.id}
                    property={property}
                    priority={index < 3}
                />
            ))}
        </div>
    );
}
