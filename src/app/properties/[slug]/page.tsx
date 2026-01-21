import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getPropertyBySlug, getAllProperties } from '@/lib/api';
import { PropertyGrid } from '@/components/property';
import { PropertySchema, BreadcrumbSchema } from '@/components/seo';
import { BedDouble, Bath, Square, Ruler, Calendar } from 'lucide-react';
import { formatPrice, formatArea } from '@/lib/utils';
import { Button, Input, Textarea } from '@/components/ui';
import type { Property } from '@/types';

interface PropertyPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const properties = getAllProperties();
    return properties.map((property) => ({
        slug: property.slug,
    }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
    const { slug } = await params;
    const property = getPropertyBySlug(slug);

    if (!property) {
        return { title: 'Property Not Found' };
    }

    return {
        title: property.metaTitle,
        description: property.metaDescription,
        openGraph: {
            title: property.metaTitle,
            description: property.metaDescription,
            images: property.images.map((img) => ({
                url: img.url,
                width: img.width,
                height: img.height,
                alt: img.alt,
            })),
        },
    };
}

function PropertySpecsGrid({ property }: { property: Property }) {
    const specs = [
        { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms },
        { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
        { icon: Square, label: 'Built Area', value: formatArea(property.builtArea) },
        ...(property.plotArea ? [{ icon: Ruler, label: 'Plot Size', value: formatArea(property.plotArea) }] : []),
        ...(property.yearBuilt ? [{ icon: Calendar, label: 'Year Built', value: property.yearBuilt }] : []),
    ];

    return (
        <div className="grid grid-cols-2 gap-3 mb-4">
            {specs.map((spec) => (
                <div key={spec.label} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#005fa3] flex items-center justify-center flex-shrink-0">
                        <spec.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wide">{spec.label}</p>
                        <p className="text-sm font-semibold text-gray-900">{spec.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function InquiryFormInline({ property }: { property: Property }) {
    return (
        <form className="space-y-3">
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Full Name</label>
                <input type="text" placeholder="Your full name" required className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]" />
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Email</label>
                <input type="email" placeholder="your@email.com" required className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]" />
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Phone (Optional)</label>
                <input type="tel" placeholder="+34 XXX XXX XXX" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3]" />
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">Message</label>
                <textarea placeholder={`I am interested in ${property.title}. Please contact me with more details.`} required rows={3} className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#005fa3] resize-none" />
            </div>
            <div className="flex items-start gap-2">
                <input type="checkbox" required className="mt-0.5 w-3.5 h-3.5" />
                <label className="text-xs text-gray-600">I agree to the <a href="/privacy" className="text-[#005fa3] underline">privacy policy</a> and consent to being contacted.</label>
            </div>
            <Button type="submit" className="w-full">Send Inquiry</Button>
        </form>
    );
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { slug } = await params;
    const property = getPropertyBySlug(slug);

    if (!property) {
        notFound();
    }

    const breadcrumbs = [
        { name: 'Properties', url: '/properties' },
        { name: property.title, url: `/properties/${property.slug}` },
    ];

    const similarProperties = getAllProperties()
        .filter((p) => p.id !== property.id)
        .slice(0, 3);

    return (
        <>
            <PropertySchema property={property} />
            <BreadcrumbSchema items={breadcrumbs} />

            {/* Header spacing */}
            <div className="pt-[7.5rem]">
                {/* Main Content with edge padding */}
                <div className="mx-4 sm:mx-6 lg:mx-10 xl:mx-16">
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-0">
                        {/* Left Column - Images (takes remaining space) */}
                        <div className="flex-1">
                            {/* Main Image */}
                            <div className="relative aspect-[4/3] lg:aspect-[16/10]">
                                <Image
                                    src={property.images[0]?.url || ''}
                                    alt={property.images[0]?.alt || property.title}
                                    fill
                                    priority
                                    className="object-cover"
                                />
                            </div>

                            {/* Image Thumbnails */}
                            {property.images.length > 1 && (
                                <div className="grid grid-cols-4 gap-1 bg-gray-100 p-1 mt-1">
                                    {property.images.slice(0, 4).map((image, index) => (
                                        <div key={index} className="relative aspect-[4/3] overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                                            <Image src={image.url} alt={image.alt} fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Column - Price, Specs & Inquiry (fixed width sidebar) */}
                        <div className="w-full lg:w-[400px] xl:w-[450px] bg-white p-4 lg:p-6 lg:border-l border-gray-200 flex-shrink-0">
                            {/* Price */}
                            <p className="text-2xl lg:text-3xl font-bold text-[#005fa3] mb-4">
                                {property.priceOnRequest ? 'Price on Request' : formatPrice(property.price)}
                            </p>

                            {/* Specs Grid */}
                            <PropertySpecsGrid property={property} />

                            {/* Reference */}
                            <p className="text-xs text-gray-400 uppercase tracking-wide mb-6 pb-4 border-b border-gray-200">
                                REF: {property.reference}
                            </p>

                            {/* Inquiry Form */}
                            <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                                Property Inquiry
                            </h3>
                            <InquiryFormInline property={property} />
                        </div>
                    </div>
                </div>

                {/* Property Details Section */}
                <div className="mt-12 lg:mt-16 px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12 bg-white">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-xl sm:text-2xl font-bold text-[#005fa3] mb-6 uppercase tracking-wide">
                            Property Overview
                        </h2>
                        <div className="prose prose-sm max-w-none text-gray-600 mb-10 text-left" dangerouslySetInnerHTML={{ __html: property.description }} />

                        {/* Features */}
                        <h2 className="text-lg sm:text-xl font-bold text-[#005fa3] mb-6 uppercase tracking-wide">
                            Features & Amenities
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
                            {property.features.interior.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3 uppercase tracking-wide text-sm">Interior Features</h3>
                                    <ul className="space-y-2">
                                        {property.features.interior.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                                                <span className="w-1.5 h-1.5 bg-[#005fa3]" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {property.features.exterior.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-3 uppercase tracking-wide text-sm">Exterior Features</h3>
                                    <ul className="space-y-2">
                                        {property.features.exterior.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                                                <span className="w-1.5 h-1.5 bg-[#005fa3]" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Similar Properties - full width background with section spacing */}
                {similarProperties.length > 0 && (
                    <div className="mt-12 lg:mt-16 bg-[#f8fbff] py-12 lg:py-20">
                        <div className="px-4 sm:px-6 lg:px-10 xl:px-16">
                            <h2 className="text-lg sm:text-xl font-bold text-[#005fa3] mb-8 uppercase tracking-wide text-center">
                                Similar Properties
                            </h2>
                            <PropertyGrid properties={similarProperties} columns={3} />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
