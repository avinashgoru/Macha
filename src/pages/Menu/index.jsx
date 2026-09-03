import React, { useState } from 'react';
import SEO from '../../components/common/SEO/SEO';
import CategoryFilter from '../../components/navigation/CategoryFilter/CategoryFilter';
import ProductCard from '../../components/cards/ProductCard/ProductCard';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { productService } from '../../services/productService';
import './Menu.css';

const CATEGORIES = ['All', 'Matcha', 'Hojicha', 'Tea', 'Seasonal'];

export default function Menu({ favorites = [], onToggleFavorite }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Derive filtered products deterministically
  const products = productService.getProducts();
  const filteredProducts = products.filter(product => {
    // 1. Category Filter
    if (activeCategory !== 'All' && product.category !== activeCategory) {
      return false;
    }
    
    // 2. Favorites Filter
    if (showFavoritesOnly && !favorites.includes(product.id)) {
      return false;
    }
    
    // 3. Search Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchDescription = product.description && product.description.toLowerCase().includes(q);
      
      if (!matchName && !matchCategory && !matchDescription) {
        return false;
      }
    }
    
    return true;
  });

  const clearSearch = () => {
    setSearchQuery('');
  };

  const clearAllFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setShowFavoritesOnly(false);
  };

  return (
    <div className="menu-page">
      <SEO 
        title="MACHÁ — Matcha Menu"
        description="Explore our signature matcha creations, crafted with premium ceremonial grade matcha and organic ingredients."
      />
      
      <div className="container">
        <header className="menu-page-header">
          <h1 className="menu-page-title">Our Menu</h1>
          <p className="menu-page-description">
            Discover our curated selection of ceremonial grade matcha, roasted teas, and seasonal specialties.
          </p>
          
          <div className="menu-search-wrapper">
            <div className="search-input-container">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                className="menu-search-input"
                placeholder="Search drinks, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search menu"
              />
              {searchQuery && (
                <button type="button" className="search-clear-button" onClick={clearSearch} aria-label="Clear search">
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="menu-filters-section">
          <CategoryFilter 
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          
          <button 
            type="button" 
            className={`favorites-filter-toggle ${showFavoritesOnly ? 'is-active' : ''}`}
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            aria-pressed={showFavoritesOnly}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={showFavoritesOnly ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginRight: '6px' }}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            Favorites
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState 
            title={showFavoritesOnly && favorites.length === 0 ? "No favorites yet" : "No drinks found"}
            message={
              showFavoritesOnly && favorites.length === 0 
                ? "Save the drinks you love and find them here." 
                : "Try adjusting your search or category filters to find what you're looking for."
            }
            actionText={showFavoritesOnly && favorites.length === 0 ? "Browse Menu" : "Clear Filters"}
            onAction={clearAllFilters}
          />
        ) : (
          <>
            {(searchQuery || showFavoritesOnly) && (
              <div className="menu-results-count text-muted" aria-live="polite">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
              </div>
            )}
            <div className="menu-product-grid">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={{
                    ...product,
                    href: `/menu/${product.id}`
                  }} 
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
