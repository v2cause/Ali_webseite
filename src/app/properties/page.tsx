import type { Metadata } from 'next';
import { getAllProperties } from '@/lib/api';
import { PropertyGrid } from '@/components/property';
import { Breadcrumbs } from '@/components/layout';
import { BreadcrumbSchema } from '@/components/seo';

export const metadata: Metadata = {
    title: 'Properties for Sale in Marbella',
    description:
        'Browse our exclusive collection of luxury properties for sale in Marbella. Villas, apartments, penthouses, and more in the Costa del Sol.',
};

export default function PropertiesPage() {
    const properties = getAllProperties();

    const breadcrumbs = [{ name: 'Properties', url: '/properties' }];

    return (
        <>
            <BreadcrumbSchema items={breadcrumbs} />

            {/* Header offset */}
            <div className="pt-[7.5rem] w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-4 sm:py-6 lg:py-8">
                    <Breadcrumbs items={breadcrumbs} />

                    {/* Page Header */}
                    <div className="mb-6 sm:mb-8">
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#005fa3] mb-2 sm:mb-3 uppercase tracking-wide">
                            Properties for Sale in Marbella
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
                            Discover our exclusive collection of luxury properties in Marbella
                            and the Costa del Sol.
                        </p>
                    </div>

                    {/* Results Count */}
                    <div className="mb-4 sm:mb-6">
                        <p className="text-sm text-gray-600">
                            <span className="font-semibold text-gray-900">{properties.length}</span>{' '}
                            properties found
                        </p>
                    </div>

                    {/* Property Grid */}
                    <PropertyGrid properties={properties} columns={3} />
                </div>
            </div>
        </>
    );
}
