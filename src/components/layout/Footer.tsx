import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { footerNavigation, siteConfig } from '@/config';

export function Footer() {
    return (
        <footer className="bg-[#003b64] text-white w-full">
            {/* Main Footer - FULL WIDTH */}
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-10 sm:py-12 lg:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="sm:col-span-2 lg:col-span-2">
                        <Link href="/" className="inline-block">
                            <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                                {siteConfig.name}
                            </span>
                        </Link>
                        <p className="mt-4 text-blue-200 text-sm sm:text-base max-w-sm">
                            {siteConfig.description}
                        </p>

                        {/* Contact Info */}
                        <div className="mt-6 sm:mt-8 space-y-3">
                            <a
                                href={`tel:${siteConfig.contact.phone}`}
                                className="flex items-center gap-3 text-blue-200 hover:text-white transition-colors text-sm sm:text-base"
                            >
                                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                                {siteConfig.contact.phone}
                            </a>
                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-3 text-blue-200 hover:text-white transition-colors text-sm sm:text-base"
                            >
                                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                                {siteConfig.contact.email}
                            </a>
                            <div className="flex items-start gap-3 text-blue-200 text-sm sm:text-base">
                                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />
                                <span>
                                    {siteConfig.contact.address.street}<br />
                                    {siteConfig.contact.address.postalCode} {siteConfig.contact.address.city}<br />
                                    {siteConfig.contact.address.country}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Properties */}
                    <div>
                        <h3 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider mb-3 sm:mb-4">
                            Properties
                        </h3>
                        <ul className="space-y-2 sm:space-y-3">
                            {footerNavigation.properties.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-blue-200 hover:text-white transition-colors text-sm"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Locations */}
                    <div>
                        <h3 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider mb-3 sm:mb-4">
                            Locations
                        </h3>
                        <ul className="space-y-2 sm:space-y-3">
                            {footerNavigation.locations.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-blue-200 hover:text-white transition-colors text-sm"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company & Legal */}
                    <div>
                        <h3 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider mb-3 sm:mb-4">
                            Company
                        </h3>
                        <ul className="space-y-2 sm:space-y-3">
                            {footerNavigation.company.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-blue-200 hover:text-white transition-colors text-sm"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - FULL WIDTH */}
            <div className="border-t border-blue-800 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-4 sm:py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
                        <p className="text-xs sm:text-sm text-blue-300 text-center sm:text-left">
                            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                            {footerNavigation.legal.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-xs sm:text-sm text-blue-300 hover:text-white transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
