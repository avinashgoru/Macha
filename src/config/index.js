/**
 * Centralized application configuration.
 * Exposes Vite environment variables cleanly and safely.
 */

// Helper to normalize URLs (remove trailing slashes to prevent double-slashes in concatenation)
const normalizeUrl = (url) => {
  if (!url) return '';
  return url.replace(/\/+$/, '');
};

export const config = {
  /**
   * Application Environment mode ('development' or 'production').
   */
  env: import.meta.env.MODE || 'development',
  
  /**
   * The canonical site URL. Used for metadata and SEO.
   */
  siteUrl: normalizeUrl(import.meta.env.VITE_SITE_URL || ''),
  
  /**
   * The base URL for the future backend API. 
   * Currently optional. Handled gracefully if missing.
   */
  apiBaseUrl: normalizeUrl(import.meta.env.VITE_API_BASE_URL || '')
};
