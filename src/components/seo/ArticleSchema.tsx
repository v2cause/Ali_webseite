import { siteConfig } from '@/config';
import type { Article } from '@/types';
import { JsonLd } from './JsonLd';

interface ArticleSchemaProps {
    article: Article;
}

export function ArticleSchema({ article }: ArticleSchemaProps) {
    const url = `${siteConfig.url}/insights/${article.slug}`;

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: article.featuredImage.url,
        author: {
            '@type': 'Person',
            name: article.author.name,
            jobTitle: article.author.role,
        },
        publisher: {
            '@type': 'Organization',
            name: siteConfig.name,
            logo: {
                '@type': 'ImageObject',
                url: `${siteConfig.url}/logo.png`,
            },
        },
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: url,
    };

    return <JsonLd data={schema} />;
}
