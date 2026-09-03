import React, { useState } from 'react';
import SEO from '../../components/common/SEO/SEO';
import CategoryFilter from '../../components/navigation/CategoryFilter/CategoryFilter';
import ProductCard from '../../components/cards/ProductCard/ProductCard';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { products } from '../../data/products';
import './Menu.css';

const CATEGORIES = ['All', 'Matcha', 'Hojicha', 'Tea', 'Seasonal'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory);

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
        </header>

        <CategoryFilter 
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {filteredProducts.length === 0 ? (
          <EmptyState 
            title="No products found"
            message={`We couldn't find any products in the ${activeCategory} category.`}
            actionText="Clear Filter"
            onAction={() => setActiveCategory('All')}
          />
        ) : (
          <div className="menu-product-grid">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={{
                  ...product,
                  href: `/menu/${product.id}`
                }} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
