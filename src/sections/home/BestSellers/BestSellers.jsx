import React from 'react';
import { bestSellers } from '../../../data/bestSellers';
import ProductCard from '../../../components/cards/ProductCard/ProductCard';
import './BestSellers.css';

export default function BestSellers() {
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
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}
