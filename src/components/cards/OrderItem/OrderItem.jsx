import React from 'react';
import { Link } from 'react-router-dom';
import SafeImage from '../../common/SafeImage/SafeImage';
import QuantityControl from '../../forms/QuantityControl/QuantityControl';
import { formatCurrency } from '../../../utils/formatCurrency';
import './OrderItem.css';

export default function OrderItem({ item, onUpdateQuantity, onRemove }) {
  // Format options nicely (e.g. "Size: Large, Milk: Oat")
  const optionEntries = Object.entries(item.selectedOptions || {});
  const hasOptions = optionEntries.length > 0;
  
  return (
    <div className="order-item">
      <div className="order-item-image-wrapper">
        <Link to={`/menu/${item.productId}`} tabIndex={-1}>
          <SafeImage src={item.image} alt={item.name} className="order-item-image" />
        </Link>
      </div>
      
      <div className="order-item-content">
        <div className="order-item-header">
          <h3 className="order-item-title">
            <Link to={`/menu/${item.productId}`} className="order-item-link">
              {item.name}
            </Link>
          </h3>
          <button 
            type="button" 
            className="order-item-remove" 
            onClick={() => onRemove(item.cartItemId)}
            aria-label={`Remove ${item.name} from order`}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        
        {hasOptions && (
          <div className="order-item-options text-muted">
            {optionEntries.map(([key, value]) => (
              <span key={key} className="order-item-option-badge">
                <span className="capitalize">{key}</span>: <span className="capitalize">{value}</span>
              </span>
            ))}
          </div>
        )}
        
        <div className="order-item-footer">
          <div className="order-item-price-col">
            <div className="order-item-total">{formatCurrency(item.totalPrice)}</div>
            {item.quantity > 1 && (
              <div className="order-item-unit text-muted">
                {formatCurrency(item.unitPrice)} each
              </div>
            )}
          </div>
          
          <QuantityControl 
            quantity={item.quantity}
            onIncrease={() => onUpdateQuantity(item.cartItemId, 1)}
            onDecrease={() => onUpdateQuantity(item.cartItemId, -1)}
          />
        </div>
      </div>
    </div>
  );
}
