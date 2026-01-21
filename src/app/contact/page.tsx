import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout';
import { BreadcrumbSchema } from '@/components/seo';
import { InquiryForm } from '@/components/property';
import { siteConfig } from '@/config';

export const metadata: Metadata = {
    title: 'Contact Us',
    description:
        'Get in touch with our Marbella real estate experts. Schedule a consultation or inquire about our luxury properties.',
};

export default function ContactPage() {
    const breadcrumbs = [{ name: 'Contact', url: '/contact' }];

    return (
        <>
            <BreadcrumbSchema items={breadcrumbs} />

            {/* Header offset */}
            <div className="pt-[7.5rem] w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-4 sm:py-6 lg:py-8">
                    <Breadcrumbs items={breadcrumbs} />

                    {/* Page Header */}
                    <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 lg:mb-10">
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#005fa3] mb-2 sm:mb-3 uppercase tracking-wide">
                            Contact Us
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600">
                            Ready to find your perfect property in Marbella? Our team is here to help.
                        </p>
                    </div>

                    {/* Contact Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-[#005fa3] mb-4 sm:mb-6 uppercase tracking-wide">
                                Get in Touch
                            </h2>

                            <div className="space-y-3 sm:space-y-4">
                                <div className="flex items-start gap-3 p-3 sm:p-4 bg-[#f8fbff] border border-gray-200">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#005fa3] flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1 text-xs sm:text-sm uppercase tracking-wide">
                                            Visit Our Office
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600">
                                            {siteConfig.contact.address.street}, {siteConfig.contact.address.postalCode} {siteConfig.contact.address.city}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3 sm:p-4 bg-[#f8fbff] border border-gray-200">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#005fa3] flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1 text-xs sm:text-sm uppercase tracking-wide">
                                            Call Us
                                        </h3>
                                        <a
                                            href={`tel:${siteConfig.contact.phone}`}
                                            className="text-xs sm:text-sm text-[#005fa3] hover:underline"
                                        >
                                            {siteConfig.contact.phone}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3 sm:p-4 bg-[#f8fbff] border border-gray-200">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#005fa3] flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1 text-xs sm:text-sm uppercase tracking-wide">
                                            Email Us
                                        </h3>
                                        <a
                                            href={`mailto:${siteConfig.contact.email}`}
                                            className="text-xs sm:text-sm text-[#005fa3] hover:underline"
                                        >
                                            {siteConfig.contact.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3 sm:p-4 bg-[#f8fbff] border border-gray-200">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#005fa3] flex items-center justify-center shrink-0">
                                        <Clock className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1 text-xs sm:text-sm uppercase tracking-wide">
                                            Office Hours
                                        </h3>
                                        <p className="text-xs sm:text-sm text-gray-600">
                                            Mon-Fri: 9AM - 6PM | Sat: 10AM - 2PM
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-[#f8fbff] border border-gray-200 p-4 sm:p-6">
                            <h2 className="text-base sm:text-lg font-bold text-[#005fa3] mb-4 uppercase tracking-wide">
                                Send a Message
                            </h2>
                            <InquiryForm />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
