import { BedDouble, Bath, Square, Ruler, Calendar } from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice, formatArea } from '@/lib/utils';

interface PropertySpecsProps {
    property: Property;
}

export function PropertySpecs({ property }: PropertySpecsProps) {
    const specs = [
        {
            icon: BedDouble,
            label: 'Bedrooms',
            value: property.bedrooms,
        },
        {
            icon: Bath,
            label: 'Bathrooms',
            value: property.bathrooms,
        },
        {
            icon: Square,
            label: 'Built Area',
            value: formatArea(property.builtArea),
        },
        ...(property.plotArea
            ? [
                {
                    icon: Ruler,
                    label: 'Plot Size',
                    value: formatArea(property.plotArea),
                },
            ]
            : []),
        ...(property.yearBuilt
            ? [
                {
                    icon: Calendar,
                    label: 'Year Built',
                    value: property.yearBuilt,
                },
            ]
            : []),
    ];

    return (
        <div className="bg-[#f8fbff] border border-gray-200 p-4 sm:p-6">
            {/* Price */}
            <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
                <p className="text-xs sm:text-sm text-gray-500 mb-1 uppercase tracking-wide">Price</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#005fa3]">
                    {property.priceOnRequest
                        ? 'Price on Request'
                        : formatPrice(property.price)}
                </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {specs.map((spec) => (
                    <div key={spec.label} className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#005fa3] flex items-center justify-center">
                            <spec.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">{spec.label}</p>
                            <p className="text-sm font-semibold text-gray-900">{spec.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reference */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Ref: {property.reference}
                </p>
            </div>
        </div>
    );
}
