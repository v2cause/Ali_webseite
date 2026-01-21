// SEO Types

export interface SeoMetadata {
    title: string;
    description: string;
    keywords?: string[];
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterCard?: 'summary' | 'summary_large_image';
    noIndex?: boolean;
    noFollow?: boolean;
}

export interface BreadcrumbItem {
    name: string;
    url: string;
}

export interface JsonLdOrganization {
    '@context': 'https://schema.org';
    '@type': 'RealEstateAgent';
    name: string;
    description: string;
    url: string;
    logo: string;
    image?: string;
    telephone: string;
    email: string;
    address: {
        '@type': 'PostalAddress';
        streetAddress: string;
        addressLocality: string;
        addressRegion: string;
        postalCode: string;
        addressCountry: string;
    };
    geo?: {
        '@type': 'GeoCoordinates';
        latitude: string;
        longitude: string;
    };
    openingHours?: string;
    sameAs?: string[];
    areaServed?: {
        '@type': 'Place';
        name: string;
    };
}

export interface JsonLdProperty {
    '@context': 'https://schema.org';
    '@type': 'RealEstateListing';
    name: string;
    description: string;
    url: string;
    datePosted: string;
    image: string[];
    offers: {
        '@type': 'Offer';
        price?: number;
        priceCurrency: string;
        availability: string;
    };
    address: {
        '@type': 'PostalAddress';
        addressLocality: string;
        addressRegion: string;
        addressCountry: string;
    };
    geo?: {
        '@type': 'GeoCoordinates';
        latitude: number;
        longitude: number;
    };
    numberOfRooms: number;
    numberOfBathroomsTotal: number;
    floorSize: {
        '@type': 'QuantitativeValue';
        value: number;
        unitCode: string;
    };
}
