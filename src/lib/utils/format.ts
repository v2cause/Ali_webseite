/**
 * Format price in EUR with proper formatting
 */
export function formatPrice(price: number, showDecimals = false): string {
    return new Intl.NumberFormat('en-EU', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: showDecimals ? 2 : 0,
        maximumFractionDigits: showDecimals ? 2 : 0,
    }).format(price);
}

/**
 * Format price in compact form (e.g., €1.5M)
 */
export function formatPriceCompact(price: number): string {
    if (price >= 1000000) {
        return `€${(price / 1000000).toFixed(1)}M`;
    }
    if (price >= 1000) {
        return `€${(price / 1000).toFixed(0)}K`;
    }
    return formatPrice(price);
}

/**
 * Format area in square meters
 */
export function formatArea(area: number): string {
    return `${area.toLocaleString()} m²`;
}
