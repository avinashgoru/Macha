import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import SafeImage from '../../components/common/SafeImage/SafeImage';
import Button from '../../components/buttons/Button/Button';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import QuantityControl from '../../components/forms/QuantityControl/QuantityControl';
import OptionGroup from '../../components/forms/OptionGroup/OptionGroup';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import './ProductDetail.css';

export default function ProductDetail({ onAddToCart, favorites = [], onToggleFavorite, preferences = {} }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = productService.getProductById(productId);

  const [activeProductId, setActiveProductId] = useState(productId);
  
  // Initialize state lazily
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const initial = {};
    if (product && product.options) {
      product.options.forEach(opt => {
        // Check if preferred choice exists and is a valid option for THIS product
        const preferredChoice = preferences[opt.id];
        const isValidPreference = preferredChoice && opt.choices.some(c => c.id === preferredChoice);
        initial[opt.id] = isValidPreference ? preferredChoice : opt.defaultChoice;
      });
    }
    return initial;
  });
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Derive state during render when productId changes (React recommended pattern)
  if (productId !== activeProductId) {
    setActiveProductId(productId);
    setQuantity(1);
    setIsAdded(false);
    const initialOptions = {};
    if (product && product.options) {
      product.options.forEach(opt => {
        const preferredChoice = preferences[opt.id];
        const isValidPreference = preferredChoice && opt.choices.some(c => c.id === preferredChoice);
        initialOptions[opt.id] = isValidPreference ? preferredChoice : opt.defaultChoice;
      });
    }
    setSelectedOptions(initialOptions);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  const handleOptionChange = (optionId, choiceId) => {
    setSelectedOptions(prev => ({ ...prev, [optionId]: choiceId }));
  };

  const handleIncrease = () => setQuantity(q => q + 1);
  const handleDecrease = () => setQuantity(q => Math.max(1, q - 1));

  // Dynamic pricing
  const { unitPrice, totalPrice } = useMemo(() => {
    if (!product) return { unitPrice: 0, totalPrice: 0 };
    
    let currentUnit = product.price;
    if (product.options) {
      product.options.forEach(opt => {
        const selectedChoiceId = selectedOptions[opt.id];
        const choice = opt.choices.find(c => c.id === selectedChoiceId);
        if (choice && choice.priceAdjustment) {
          currentUnit += choice.priceAdjustment;
        }
      });
    }
    return {
      unitPrice: currentUnit,
      totalPrice: currentUnit * quantity
    };
  }, [product, selectedOptions, quantity]);

  const handleAddToOrder = () => {
    if (!product.availability) return;
    
    // Create deterministic ID based on product and sorted selected options
    const optionEntries = Object.entries(selectedOptions).sort(([a], [b]) => a.localeCompare(b));
    const optionHash = optionEntries.map(([k, v]) => `${k}:${v}`).join('-');
    const cartItemId = `${product.id}${optionHash ? `-${optionHash}` : ''}`;

    const configuredItem = {
      cartItemId,
      productId: product.id,
      name: product.name,
      image: product.image,
      selectedOptions,
      quantity,
      unitPrice,
      totalPrice
    };
    
    if (onAddToCart) {
      onAddToCart(configuredItem);
    }
    
    setIsAdded(true);
    // Reset confirmation state after 2s
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  if (!product) {
    return (
      <div className="product-detail-page">
        <SEO title="Product Not Found — MACHÁ" />
        <div className="container" style={{ paddingTop: 'var(--space-12)' }}>
          <EmptyState 
            title="Product Not Found"
            message="We couldn't find the product you were looking for."
            actionText="Back to Menu"
            onAction={() => navigate('/menu')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <SEO 
        title={`${product.name} — MACHÁ`}
        description={product.description}
      />
      
      <div className="container">
        <nav className="product-detail-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/menu" className="breadcrumb-link">Menu</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current" aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail-layout">
          <div className="product-detail-visual">
            <div className="product-detail-image-wrapper">
              <SafeImage 
                src={product.image}
                alt={product.name}
                className="product-detail-image"
                loading="eager"
              />
              {product.badge && (
                <div className="product-detail-badge">
                  {product.badge}
                </div>
              )}
            </div>
          </div>

          <div className="product-detail-info">
            <span className="product-detail-category uppercase-tracking">{product.category}</span>
            <div className="product-detail-title-row">
              <h1 className="product-detail-title">{product.name}</h1>
              {onToggleFavorite && (
                <button 
                  type="button"
                  className={`product-detail-favorite-button ${favorites.includes(product.id) ? 'is-favorite' : ''}`}
                  onClick={() => onToggleFavorite(product.id)}
                  aria-pressed={favorites.includes(product.id)}
                  aria-label={favorites.includes(product.id) ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill={favorites.includes(product.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
              )}
            </div>
            <div className="product-detail-price">{formatCurrency(unitPrice)}</div>
            
            <p className="product-detail-description">
              {product.description}
            </p>
            
            <form 
              className="product-detail-form"
              onSubmit={(e) => { e.preventDefault(); handleAddToOrder(); }}
            >
              {product.options && product.options.map(option => (
                <OptionGroup 
                  key={option.id}
                  option={option}
                  selectedValue={selectedOptions[option.id]}
                  onChange={handleOptionChange}
                  disabled={!product.availability}
                />
              ))}

              <div className="product-detail-quantity-wrapper" style={{ marginBottom: 'var(--space-8)' }}>
                <span className="option-group-legend" style={{ display: 'block', marginBottom: 'var(--space-3)' }}>
                  Quantity
                </span>
                <QuantityControl 
                  quantity={quantity}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  disabled={!product.availability}
                />
              </div>

              <div className="product-detail-actions">
                {!product.availability ? (
                  <Button type="button" variant="primary" disabled={true} style={{ width: '100%', opacity: 0.5 }}>
                    Sold Out
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    variant="primary" 
                    style={{ 
                      width: '100%', 
                      transition: 'background-color 0.2s ease, border-color 0.2s ease',
                      backgroundColor: isAdded ? 'var(--color-primary-light)' : undefined,
                      borderColor: isAdded ? 'var(--color-primary-light)' : undefined
                    }}
                  >
                    {isAdded ? "Added to Order ✓" : `Add to Order — ${formatCurrency(totalPrice)}`}
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
