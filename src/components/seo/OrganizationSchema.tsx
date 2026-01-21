import { siteConfig } from '@/config';
import { JsonLd } from './JsonLd';

export function OrganizationSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        image: `${siteConfig.url}/office.jpg`,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.contact.address.street,
            addressLocality: siteConfig.contact.address.city,
            addressRegion: siteConfig.contact.address.region,
            postalCode: siteConfig.contact.address.postalCode,
            addressCountry: 'ES',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: String(siteConfig.contact.coordinates.lat),
            longitude: String(siteConfig.contact.coordinates.lng),
        },
        openingHours: siteConfig.openingHours,
        sameAs: [
            siteConfig.social.instagram,
            siteConfig.social.linkedin,
            siteConfig.social.facebook,
        ].filter(Boolean),
        areaServed: {
            '@type': 'Place',
            name: 'Marbella, Costa del Sol, Spain',
        },
    };

    return <JsonLd data={schema} />;
}
