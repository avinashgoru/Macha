import React from 'react';
import { Link } from 'react-router-dom';
import SafeImage from '../../common/SafeImage/SafeImage';
import { formatCurrency } from '../../../utils/formatCurrency';
import './ProductCard.css';

export default function ProductCard({ product, isFavorite, onToggleFavorite }) {
  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(product.id);
    }
  };

  return (
    <article className="product-card">
      <div className="product-image-container">
        <Link to={product.href} className="product-card-link" tabIndex="-1" aria-hidden="true">
          <SafeImage 
            src={product.image} 
            alt="" 
            className="product-image"
            loading="lazy"
          />
        </Link>
        
        {onToggleFavorite && (
          <button 
            type="button"
            className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
            onClick={handleFavoriteClick}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        )}

        {product.badge && (
          <div className="product-badge" style={{ pointerEvents: 'none' }}>
            {product.badge}
          </div>
        )}
      </div>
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
