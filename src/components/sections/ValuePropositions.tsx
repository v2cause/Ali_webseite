import { Award, Users, Building, Globe } from 'lucide-react';

const values = [
    {
        icon: Building,
        title: 'Exclusive Portfolio',
        description:
            'Access to off-market properties and the finest listings in Marbella and the Costa del Sol.',
    },
    {
        icon: Users,
        title: 'Local Expertise',
        description:
            'Our team of local specialists brings decades of experience and unparalleled market knowledge.',
    },
    {
        icon: Award,
        title: 'Premium Service',
        description:
            'Personalized attention and white-glove service throughout your property journey.',
    },
    {
        icon: Globe,
        title: 'Global Network',
        description:
            'Connected to international buyers and sellers, expanding your reach worldwide.',
    },
];

export function ValuePropositions() {
    return (
        <section className="py-16 sm:py-20 lg:py-28 bg-white w-full">
            <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-20">
                {/* Header - Centered */}
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 lg:mb-16">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#005fa3] mb-4 uppercase tracking-wide">
                        Why Choose Us
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                        We combine deep local knowledge with international standards to
                        deliver exceptional results for our clients.
                    </p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {values.map((value) => (
                        <div
                            key={value.title}
                            className="bg-[#f8fbff] p-6 sm:p-8 border border-gray-200 hover:border-[#005fa3] transition-colors text-center"
                        >
                            <div className="w-12 h-12 bg-[#005fa3] flex items-center justify-center mb-5 sm:mb-6 mx-auto">
                                <value.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 uppercase tracking-wide">
                                {value.title}
                            </h3>
                            <p className="text-sm text-gray-600">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
