import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/layout';
import { BreadcrumbSchema } from '@/components/seo';
import { siteConfig } from '@/config';

export const metadata: Metadata = {
    title: 'About Us',
    description: `Learn about ${siteConfig.name} - Your trusted partner for luxury real estate in Marbella with over 15 years of experience.`,
};

const team = [
    {
        name: 'Alexandra Martinez',
        role: 'Founder & Director',
        bio: 'With over 20 years in Marbella real estate, Alexandra brings unparalleled expertise.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    },
    {
        name: 'Carlos Rodriguez',
        role: 'Senior Property Consultant',
        bio: 'Specializing in luxury villas and off-market properties.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
        name: 'Sophie Laurent',
        role: 'International Sales Manager',
        bio: 'Fluent in five languages, connecting international buyers.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    },
];

export default function AboutPage() {
    const breadcrumbs = [{ name: 'About', url: '/about' }];

    return (
        <>
            <BreadcrumbSchema items={breadcrumbs} />

            {/* Header offset */}
            <div className="pt-[7.5rem] w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-4 sm:py-6 lg:py-8">
                    <Breadcrumbs items={breadcrumbs} />

                    {/* Hero Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center mb-10 sm:mb-12 lg:mb-16">
                        <div>
                            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#005fa3] mb-3 sm:mb-4 uppercase tracking-wide">
                                About {siteConfig.name}
                            </h1>
                            <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                                For over 15 years, we have been the trusted partner for
                                discerning buyers and sellers in Marbella premium real estate
                                market.
                            </p>
                            <p className="text-sm text-gray-600">
                                Our deep local knowledge, combined with an international network
                                and commitment to excellence, ensures that every client receives
                                personalized attention.
                            </p>
                        </div>

                        <div className="relative aspect-[4/3] overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
                                alt="Marbella Luxury Estates office"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Our Values */}
                    <div className="mb-10 sm:mb-12 lg:mb-16">
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#005fa3] mb-4 sm:mb-6 text-center uppercase tracking-wide">
                            Our Values
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                            <div className="text-center p-4 sm:p-6 bg-[#f8fbff] border border-gray-200">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <span className="text-base sm:text-lg font-bold text-white">01</span>
                                </div>
                                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 uppercase tracking-wide">
                                    Integrity
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600">
                                    Transparency and honesty in every transaction.
                                </p>
                            </div>

                            <div className="text-center p-4 sm:p-6 bg-[#f8fbff] border border-gray-200">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <span className="text-base sm:text-lg font-bold text-white">02</span>
                                </div>
                                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 uppercase tracking-wide">
                                    Excellence
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600">
                                    Highest standards in service and market knowledge.
                                </p>
                            </div>

                            <div className="text-center p-4 sm:p-6 bg-[#f8fbff] border border-gray-200">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center mx-auto mb-3 sm:mb-4">
                                    <span className="text-base sm:text-lg font-bold text-white">03</span>
                                </div>
                                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 uppercase tracking-wide">
                                    Discretion
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600">
                                    Your privacy is handled with utmost confidentiality.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Team Section */}
                    <div>
                        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#005fa3] mb-4 sm:mb-6 text-center uppercase tracking-wide">
                            Meet Our Team
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {team.map((member) => (
                                <div key={member.name} className="text-center bg-[#f8fbff] border border-gray-200 p-4 sm:p-6">
                                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-3 sm:mb-4 overflow-hidden">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1 uppercase tracking-wide">
                                        {member.name}
                                    </h3>
                                    <p className="text-[#005fa3] text-xs sm:text-sm mb-2">{member.role}</p>
                                    <p className="text-xs sm:text-sm text-gray-600">{member.bio}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
