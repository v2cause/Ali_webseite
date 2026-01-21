// Navigation Configuration

export interface NavItem {
    label: string;
    href: string;
    children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
    {
        label: 'Properties',
        href: '/properties',
        children: [
            { label: 'All Properties', href: '/properties' },
            { label: 'Luxury Villas', href: '/properties/luxury-villas-marbella' },
            { label: 'Apartments', href: '/properties/apartments-marbella' },
            { label: 'Penthouses', href: '/properties/penthouses-marbella' },
            { label: 'Beachfront', href: '/properties/beachfront-properties-marbella' },
        ],
    },
    {
        label: 'Locations',
        href: '/properties',
        children: [
            { label: 'Golden Mile', href: '/properties/golden-mile-marbella' },
            { label: 'Puerto Banus', href: '/properties/puerto-banus' },
            { label: 'Nueva Andalucia', href: '/properties/nueva-andalucia' },
            { label: 'Sierra Blanca', href: '/properties/sierra-blanca' },
            { label: 'La Zagaleta', href: '/properties/la-zagaleta' },
        ],
    },
    {
        label: 'Insights',
        href: '/insights',
    },
    {
        label: 'About',
        href: '/about',
    },
    {
        label: 'Contact',
        href: '/contact',
    },
];

export const footerNavigation = {
    properties: [
        { label: 'All Properties', href: '/properties' },
        { label: 'Luxury Villas', href: '/properties/luxury-villas-marbella' },
        { label: 'Apartments', href: '/properties/apartments-marbella' },
        { label: 'Penthouses', href: '/properties/penthouses-marbella' },
    ],
    locations: [
        { label: 'Golden Mile', href: '/properties/golden-mile-marbella' },
        { label: 'Puerto Banus', href: '/properties/puerto-banus' },
        { label: 'Nueva Andalucia', href: '/properties/nueva-andalucia' },
        { label: 'Sierra Blanca', href: '/properties/sierra-blanca' },
    ],
    company: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Insights', href: '/insights' },
        { label: 'FAQ', href: '/faq' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'Imprint', href: '/imprint' },
    ],
};
