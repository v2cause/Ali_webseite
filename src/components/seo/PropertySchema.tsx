import { siteConfig } from '@/config';
import type { Property } from '@/types';
import { JsonLd } from './JsonLd';

interface PropertySchemaProps {
    property: Property;
}

export function PropertySchema({ property }: PropertySchemaProps) {
    const url = `${siteConfig.url}/properties/${property.slug}`;

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        name: property.title,
        description: property.description.replace(/<[^>]*>/g, '').substring(0, 200),
        url,
        datePosted: property.publishedAt || property.createdAt,
        image: property.images.map((img) => img.url),
        offers: {
            '@type': 'Offer',
            price: property.priceOnRequest ? undefined : property.price,
            priceCurrency: 'EUR',
            availability:
                property.status === 'for-sale'
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/SoldOut',
        },
        address: {
            '@type': 'PostalAddress',
            addressLocality: property.location.city,
            addressRegion: property.location.region,
            addressCountry: property.location.country,
        },
        ...(property.location.coordinates && !property.location.isApproximate
            ? {
                geo: {
                    '@type': 'GeoCoordinates',
                    latitude: property.location.coordinates.lat,
                    longitude: property.location.coordinates.lng,
                },
            }
            : {}),
        numberOfRooms: property.bedrooms,
        numberOfBathroomsTotal: property.bathrooms,
        floorSize: {
            '@type': 'QuantitativeValue',
            value: property.builtArea,
            unitCode: 'MTK',
        },
    };

    return <JsonLd data={schema} />;
}
