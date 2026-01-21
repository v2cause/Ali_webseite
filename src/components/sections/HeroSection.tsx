import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui';

export function HeroSection() {
    return (
        <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] flex items-center pt-[7.5rem] w-full">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
                    alt="Luxury villa in Marbella with pool"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#003b64]/70 via-[#003b64]/40 to-[#003b64]/70" />
            </div>

            {/* Content - FULL WIDTH */}
            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16 py-12 sm:py-16 lg:py-20">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight uppercase tracking-wide">
                        Marbella Property
                        <span className="block text-blue-200 mt-2">Villas & Apartments</span>
                    </h1>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-blue-100 max-w-xl mx-auto px-4">
                        Discover exclusive luxury properties in Marbella and the Costa del Sol
                    </p>

                    {/* Search Box */}
                    <div className="mt-6 sm:mt-8 lg:mt-10 bg-white p-3 sm:p-4 shadow-xl max-w-2xl mx-auto">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                            <select className="w-full px-3 py-2 border border-gray-300 text-gray-700 text-sm focus:outline-none focus:border-[#005fa3]">
                                <option>Location</option>
                                <option>Golden Mile</option>
                                <option>Puerto Banus</option>
                                <option>Nueva Andalucia</option>
                            </select>
                            <select className="w-full px-3 py-2 border border-gray-300 text-gray-700 text-sm focus:outline-none focus:border-[#005fa3]">
                                <option>Property Type</option>
                                <option>Villa</option>
                                <option>Apartment</option>
                                <option>Penthouse</option>
                            </select>
                            <select className="w-full px-3 py-2 border border-gray-300 text-gray-700 text-sm focus:outline-none focus:border-[#005fa3]">
                                <option>Price Range</option>
                                <option>€500K - €1M</option>
                                <option>€1M - €3M</option>
                                <option>€3M+</option>
                            </select>
                        </div>
                        <Link href="/properties" className="block mt-3">
                            <Button size="md" className="w-full flex items-center justify-center gap-2">
                                <Search className="w-4 h-4" />
                                Search Properties
                            </Button>
                        </Link>
                    </div>

                    {/* Quick Links */}
                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                        <Link href="/properties">
                            <Button size="sm" variant="outline" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white hover:text-[#005fa3] w-full sm:w-auto">
                                View All Properties
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button size="sm" variant="outline" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white hover:text-[#005fa3] w-full sm:w-auto">
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
