// Filter Types
import { PropertyType } from './property';

export interface PropertyFilters {
    priceMin?: number;
    priceMax?: number;
    bedroomsMin?: number;
    types?: PropertyType[];
    locations?: string[];
    features?: string[];
    sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'featured';
    page?: number;
}

export function filtersToSearchParams(filters: PropertyFilters): URLSearchParams {
    const params = new URLSearchParams();

    if (filters.priceMin) params.set('price_min', String(filters.priceMin));
    if (filters.priceMax) params.set('price_max', String(filters.priceMax));
    if (filters.bedroomsMin) params.set('beds', String(filters.bedroomsMin));
    if (filters.types?.length) params.set('type', filters.types.join(','));
    if (filters.locations?.length) params.set('location', filters.locations.join(','));
    if (filters.sortBy) params.set('sort', filters.sortBy);
    if (filters.page && filters.page > 1) params.set('page', String(filters.page));

    return params;
}

export function searchParamsToFilters(params: URLSearchParams): PropertyFilters {
    const filters: PropertyFilters = {};

    const priceMin = params.get('price_min');
    if (priceMin) filters.priceMin = Number(priceMin);

    const priceMax = params.get('price_max');
    if (priceMax) filters.priceMax = Number(priceMax);

    const beds = params.get('beds');
    if (beds) filters.bedroomsMin = Number(beds);

    const type = params.get('type');
    if (type) filters.types = type.split(',') as PropertyType[];

    const location = params.get('location');
    if (location) filters.locations = location.split(',');

    const sort = params.get('sort');
    if (sort) filters.sortBy = sort as PropertyFilters['sortBy'];

    const page = params.get('page');
    if (page) filters.page = Number(page);

    return filters;
}
