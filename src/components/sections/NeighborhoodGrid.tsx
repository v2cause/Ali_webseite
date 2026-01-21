import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const neighborhoods = [
    {
        name: 'Golden Mile',
        description: 'Premier beachfront living',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        href: '/properties/golden-mile-marbella',
        count: 45,
    },
    {
        name: 'Puerto Banus',
        description: 'Luxury marina lifestyle',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        href: '/properties/puerto-banus',
        count: 38,
    },
    {
        name: 'Nueva Andalucia',
        description: 'Golf valley paradise',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        href: '/properties/nueva-andalucia',
        count: 52,
    },
    {
        name: 'Sierra Blanca',
        description: 'Exclusive gated community',
        image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80',
        href: '/properties/sierra-blanca',
        count: 28,
    },
];

export function NeighborhoodGrid() {
    return (
        <section className="py-16 sm:py-20 lg:py-28 bg-[#f8fbff] w-full">
            <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-20">
                {/* Header - Centered */}
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#005fa3] mb-4 uppercase tracking-wide">
                        Explore Locations
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                        Discover the most sought-after locations in Marbella, each offering
                        a unique lifestyle and investment opportunity.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {neighborhoods.map((neighborhood) => (
                        <Link
                            key={neighborhood.name}
                            href={neighborhood.href}
                            className="group relative h-56 sm:h-64 lg:h-80 overflow-hidden"
                        >
                            <Image
                                src={neighborhood.image}
                                alt={neighborhood.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#003b64]/90 via-[#003b64]/30 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                                <div className="flex items-end justify-between">
                                    <div>
                                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 uppercase tracking-wide">
                                            {neighborhood.name}
                                        </h3>
                                        <p className="text-blue-200 text-sm sm:text-base">{neighborhood.description}</p>
                                        <p className="text-xs sm:text-sm text-blue-300 mt-1 sm:mt-2">
                                            {neighborhood.count} properties
                                        </p>
                                    </div>
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center group-hover:bg-white group-hover:text-[#005fa3] transition-colors">
                                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-[#005fa3] group-hover:translate-x-0.5 transition-all" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
