import { products } from '../data/products';
import { bestSellers } from '../data/bestSellers';

/**
 * Product Service
 * 
 * Provides a clean boundary for data access.
 * Currently uses static local data, preparing the architecture for a future API.
 */
export const productService = {
  /**
   * Get all available products in the catalog.
   */
  getProducts: () => {
    return products;
  },

  /**
   * Get a single product by its unique ID.
   * Returns undefined if the product is not found.
   */
  getProductById: (productId) => {
    return products.find(product => product.id === productId);
  },

  /**
   * Get the curated list of best sellers.
   */
  getBestSellers: () => {
    return bestSellers;
  }
};
