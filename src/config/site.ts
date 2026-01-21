// Site Configuration

export const siteConfig = {
    name: 'Marbella Luxury Estates',
    description: 'Exclusive luxury real estate in Marbella and the Costa del Sol. Discover premium villas, apartments, and penthouses with expert guidance.',
    url: 'https://marbella-luxury-estates.com',
    ogImage: '/og-image.jpg',

    // Contact Information
    contact: {
        phone: '+34 951 123 456',
        email: 'info@marbella-luxury-estates.com',
        address: {
            street: 'Avenida Ricardo Soriano 72',
            city: 'Marbella',
            postalCode: '29601',
            region: 'Málaga',
            country: 'Spain',
        },
        coordinates: {
            lat: 36.5100,
            lng: -4.8850,
        },
    },

    // Social Media
    social: {
        instagram: 'https://instagram.com/marbellaestates',
        linkedin: 'https://linkedin.com/company/marbellaestates',
        facebook: 'https://facebook.com/marbellaestates',
    },

    // Business Hours
    openingHours: 'Mo-Fr 09:00-18:00, Sa 10:00-14:00',

    // Default SEO
    defaultSeo: {
        title: 'Luxury Real Estate Marbella | Marbella Luxury Estates',
        description: 'Discover exclusive luxury properties in Marbella. Premium villas, apartments, and penthouses in the Costa del Sol. Expert guidance from local specialists.',
        keywords: [
            'luxury real estate marbella',
            'marbella property',
            'luxury villas marbella',
            'costa del sol property',
            'marbella homes',
        ],
    },

    // Localization
    defaultLocale: 'en',
    locales: ['en', 'es'],
};

export type SiteConfig = typeof siteConfig;
