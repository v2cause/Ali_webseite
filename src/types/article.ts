// Article Types

export interface ArticleAuthor {
    id: string;
    name: string;
    role: string;
    photo: string;
    bio: string;
}

export interface ArticleCategory {
    id: string;
    name: string;
    slug: string;
}

export interface Article {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: ArticleCategory;
    tags: string[];
    author: ArticleAuthor;
    featuredImage: {
        url: string;
        alt: string;
        width: number;
        height: number;
    };
    metaTitle: string;
    metaDescription: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    publishedAt: string;
    updatedAt: string;
    readingTime: number;
    relatedArticles?: string[];
    relatedProperties?: string[];
}
