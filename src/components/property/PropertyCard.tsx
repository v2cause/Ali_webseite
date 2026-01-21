import Image from 'next/image';
import Link from 'next/link';
import { MapPin, BedDouble, Bath, Square } from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice, formatArea, cn } from '@/lib/utils';

interface PropertyCardProps {
    property: Property;
    priority?: boolean;
    className?: string;
}

export function PropertyCard({
    property,
    priority = false,
    className,
}: PropertyCardProps) {
    const primaryImage =
        property.images.find((img) => img.isPrimary) ?? property.images[0];

    return (
        <article className={cn('group bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow', className)}>
            <Link href={`/properties/${property.slug}`}>
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                    {primaryImage && (
                        <Image
                            src={primaryImage.url}
                            alt={primaryImage.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            priority={priority}
                        />
                    )}

                    {/* Reference Badge - CasaMarbella style */}
                    <div className="absolute top-3 left-3 bg-[#005fa3] text-white text-xs px-2.5 py-1 font-medium">
                        REF: {property.reference}
                    </div>

                    {/* Bottom Spec Ribbon - CasaMarbella style */}
                    <div className="absolute bottom-0 left-0 right-0 bg-[#005fa3]/90 text-white px-3 sm:px-4 py-2 sm:py-2.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <span className="flex items-center gap-1">
                                    <BedDouble className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    {property.bedrooms}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Bath className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    {property.bathrooms}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Square className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    {formatArea(property.builtArea)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 line-clamp-1 group-hover:text-[#005fa3] transition-colors">
                        {property.title}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3 sm:mb-4">
                        <MapPin className="w-4 h-4 text-[#005fa3]" />
                        <span>
                            {property.location.neighborhood}, {property.location.city}
                        </span>
                    </div>

                    {/* Price */}
                    <p className="text-lg sm:text-xl font-bold text-[#005fa3]">
                        {property.priceOnRequest
                            ? 'Price on Request'
                            : formatPrice(property.price)}
                    </p>
                </div>
            </Link>
        </article>
    );
}
