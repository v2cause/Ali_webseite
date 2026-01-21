'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNavigation, siteConfig } from '@/config';
import { Button } from '@/components/ui';

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full">
            {/* Top Bar - Contact Info - FULL WIDTH */}
            <div className="bg-[#003b64] text-white w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
                    <div className="flex items-center justify-between h-10 text-sm">
                        <div className="hidden sm:flex items-center gap-6">
                            <a
                                href={`tel:${siteConfig.contact.phone}`}
                                className="flex items-center gap-2 hover:text-blue-200 transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5" />
                                {siteConfig.contact.phone}
                            </a>
                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-2 hover:text-blue-200 transition-colors"
                            >
                                <Mail className="w-3.5 h-3.5" />
                                {siteConfig.contact.email}
                            </a>
                        </div>
                        <div className="flex items-center gap-4 ml-auto">
                            <span className="text-blue-200 text-xs">EN | ES</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header - FULL WIDTH */}
            <nav className="bg-white border-b border-gray-200 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-16">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center flex-shrink-0">
                            <span className="text-xl sm:text-2xl font-bold text-[#005fa3] tracking-tight">
                                {siteConfig.name}
                            </span>
                        </Link>

                        {/* Desktop Navigation - Centered */}
                        <div className="hidden lg:flex items-center justify-center flex-1 px-8">
                            <div className="flex items-center gap-8">
                                {mainNavigation.map((item) => (
                                    <div
                                        key={item.label}
                                        className="relative"
                                        onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                                        onMouseLeave={() => setActiveDropdown(null)}
                                    >
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                'flex items-center gap-1 text-sm font-medium uppercase tracking-wide',
                                                'text-[#005fa3] hover:text-[#003b64] transition-colors py-2'
                                            )}
                                        >
                                            {item.label}
                                            {item.children && (
                                                <ChevronDown className="w-4 h-4" />
                                            )}
                                        </Link>

                                        {/* Dropdown */}
                                        {item.children && activeDropdown === item.label && (
                                            <div className="absolute top-full left-0 pt-2">
                                                <div className="bg-white shadow-lg border border-gray-200 py-2 min-w-[220px]">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f8fbff] hover:text-[#005fa3] transition-colors"
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="hidden lg:block flex-shrink-0">
                            <Button size="sm">
                                Contact Us
                            </Button>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            className="lg:hidden p-2 text-[#005fa3]"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden border-t border-gray-200 py-4">
                            {mainNavigation.map((item) => (
                                <div key={item.label} className="py-2">
                                    <Link
                                        href={item.href}
                                        className="block text-base font-medium uppercase tracking-wide text-[#005fa3] py-2"
                                        onClick={() => !item.children && setMobileMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                    {item.children && (
                                        <div className="pl-4 space-y-1 mt-1">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className="block text-sm text-gray-600 py-2"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 px-2">
                                <Button className="w-full">Contact Us</Button>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
}
