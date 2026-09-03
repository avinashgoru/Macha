import React from 'react';
import { Link } from 'react-router-dom';
import SafeImage from '../../common/SafeImage/SafeImage';
import { formatCurrency } from '../../../utils/formatCurrency';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={product.href} className="product-card-link" tabIndex="-1" aria-hidden="true">
        <div className="product-image-container">
          <SafeImage 
            src={product.image} 
            alt="" 
            className="product-image"
            loading="lazy"
          />
          {product.badge && (
            <div className="product-badge">
              {product.badge}
            </div>
          )}
        </div>
      </Link>
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">
            <Link to={product.href} className="product-title-link" aria-label={`View ${product.name}`}>
              {product.name}
            </Link>
          </h3>
          <span className="product-price">{formatCurrency(product.price)}</span>
        </div>
        <p className="product-description text-muted">
          {product.description}
        </p>
      </div>
    </article>
  );
}
