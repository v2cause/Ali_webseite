import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui';
import { siteConfig } from '@/config';

export function ContactCTA() {
    return (
        <section className="py-16 sm:py-20 lg:py-28 bg-[#005fa3] w-full">
            <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Content - Centered on mobile */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-5 sm:mb-6 uppercase tracking-wide">
                            Find Your Dream Property
                        </h2>
                        <p className="text-blue-100 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                            Let our expert team guide you through the process. Whether
                            you are buying, selling, or investing, we are here to help you make
                            the right decision.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                            <Link href="/contact">
                                <Button size="lg" className="group bg-white text-[#005fa3] hover:bg-blue-50 w-full sm:w-auto">
                                    Contact Us
                                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="bg-[#003b64] p-6 sm:p-8">
                        <h3 className="text-base sm:text-lg font-semibold text-white mb-5 sm:mb-6 uppercase tracking-wide text-center lg:text-left">
                            Get in Touch
                        </h3>

                        <div className="space-y-5 sm:space-y-6">
                            <a
                                href={`tel:${siteConfig.contact.phone}`}
                                className="flex items-center gap-4 text-blue-200 hover:text-white transition-colors group"
                            >
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center group-hover:bg-white group-hover:text-[#005fa3] transition-colors">
                                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <p className="text-xs sm:text-sm text-blue-300">Call us</p>
                                    <p className="text-base sm:text-lg font-medium text-white">{siteConfig.contact.phone}</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-4 text-blue-200 hover:text-white transition-colors group"
                            >
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#005fa3] flex items-center justify-center group-hover:bg-white group-hover:text-[#005fa3] transition-colors">
                                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <p className="text-xs sm:text-sm text-blue-300">Email us</p>
                                    <p className="text-base sm:text-lg font-medium text-white">{siteConfig.contact.email}</p>
                                </div>
                            </a>
                        </div>

                        <p className="mt-6 text-xs sm:text-sm text-blue-300 text-center lg:text-left">
                            Office hours: {siteConfig.openingHours}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
