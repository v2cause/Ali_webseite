import { siteConfig } from '@/config';
import type { BreadcrumbItem } from '@/types';
import { JsonLd } from './JsonLd';

interface BreadcrumbSchemaProps {
    items: BreadcrumbItem[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: siteConfig.url,
            },
            ...items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 2,
                name: item.name,
                item: `${siteConfig.url}${item.url}`,
            })),
        ],
    };

    return <JsonLd data={schema} />;
}
