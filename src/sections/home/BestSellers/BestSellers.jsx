import React from 'react';
import { productService } from '../../../services/productService';
import ProductCard from '../../../components/cards/ProductCard/ProductCard';
import './BestSellers.css';

export default function BestSellers({ favorites = [], onToggleFavorite }) {
  return (
    <section className="best-sellers-section" aria-labelledby="best-sellers-heading">
      <div className="container">
        
        <div className="best-sellers-header">
          <h2 id="best-sellers-heading" className="best-sellers-title">
            Signature Menu
          </h2>
          <p className="best-sellers-subtitle text-muted">
            Our most loved creations, crafted with premium ceremonial grade matcha and organic ingredients.
          </p>
        </div>

        <div className="best-sellers-grid">
          {productService.getBestSellers().map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
