/**
 * Generate a URL-friendly slug from a string
 */
export function slugify(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

/**
 * Generate a property slug from title and reference
 */
export function generatePropertySlug(title: string, reference: string): string {
    const sluggedTitle = slugify(title);
    return `${sluggedTitle}-ref-${reference.toLowerCase()}`;
}
