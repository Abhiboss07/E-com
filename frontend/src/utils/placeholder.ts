// Placeholder image utility
// Generates a data URI for placeholder images to avoid proxy errors

export function getPlaceholderImage(width: number, height: number, text?: string): string {
  // Create SVG placeholder
  const displayText = text || `${width}×${height}`;
  
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e5e7eb"/>
      <text 
        x="50%" 
        y="50%" 
        dominant-baseline="middle" 
        text-anchor="middle" 
        font-family="Arial, sans-serif" 
        font-size="14" 
        fill="#9ca3af"
      >
        ${displayText}
      </text>
    </svg>
  `;
  
  // Convert to data URI
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Common placeholder sizes
export const PLACEHOLDER_IMAGES = {
  product: getPlaceholderImage(300, 200, 'Product Image'),
  cart: getPlaceholderImage(100, 100, 'Product'),
  checkout: getPlaceholderImage(60, 60, ''),
  thumbnail: getPlaceholderImage(80, 80, ''),
};

// Fallback image URLs (using reliable CDN)
export const FALLBACK_IMAGES = {
  product: 'https://via.placeholder.com/300x200/e5e7eb/9ca3af?text=Product+Image',
  cart: 'https://via.placeholder.com/100x100/e5e7eb/9ca3af?text=Product',
  checkout: 'https://via.placeholder.com/60x60/e5e7eb/9ca3af',
  thumbnail: 'https://via.placeholder.com/80x80/e5e7eb/9ca3af',
};
