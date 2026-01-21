import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PropertyGrid } from '@/components/property';
import { Button } from '@/components/ui';
import type { Property } from '@/types';

interface FeaturedPropertiesProps {
    properties: Property[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
    return (
        <section className="py-16 sm:py-20 lg:py-28 bg-[#f8fbff] w-full">
            <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-20">
                {/* Header - Centered */}
                <div className="text-center mb-10 sm:mb-12 lg:mb-14">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#005fa3] uppercase tracking-wide">
                        Latest Properties
                    </h2>
                    <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
                        Discover our most recent listings in Marbella
                    </p>
                    <div className="mt-6">
                        <Link href="/properties">
                            <Button variant="outline" className="group">
                                View All
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Property Grid */}
                <PropertyGrid properties={properties} columns={3} />
            </div>
        </section>
    );
}
