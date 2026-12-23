const getAPIUrl = () => {
    return window.location.origin.includes('localhost')
        ? 'http://localhost'
        : window.location.origin;
};

export const getFileUrl = (path) => {
    const defaultImage = '/assets/images/placeholder.svg';
    const fallbackImage = defaultImage;
    
    if (!path || path.includes('placeholder.svg')) return defaultImage;
    if (path.startsWith('http')) return path;
    if (path.startsWith('public/')) return path;
    
    // For uploaded files
    if (path.startsWith('/uploads') || path.startsWith('uploads')) {
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        const apiUrl = getAPIUrl();
        // Since Nginx serves /uploads/, we can just point to the mapped location
        return `${apiUrl}${cleanPath}`;
    }
    
    return path || fallbackImage;
};

/**
 * Stock helpers. stockQuantity null/undefined = stock is not tracked (unlimited).
 */
export const isOutOfStock = (product) =>
    product?.stockQuantity != null && product.stockQuantity <= 0;

export const maxOrderQuantity = (product) =>
    product?.stockQuantity != null ? Math.max(0, product.stockQuantity) : Infinity;

/**
 * The ?redirect= target if it is a path on this site, else null.
 * Rejects absolute and protocol-relative URLs (open redirect).
 */
export const safeRedirectPath = (value) => {
    if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return null
    return value
}
