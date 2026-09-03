import React from 'react';
import './QuantityControl.css';

export default function QuantityControl({ 
  quantity, 
  onIncrease, 
  onDecrease, 
  min = 1, 
  max = 99,
  disabled = false
}) {
  return (
    <div className={`quantity-control ${disabled ? 'is-disabled' : ''}`}>
      <button 
        type="button"
        className="quantity-button" 
        onClick={onDecrease} 
        disabled={disabled || quantity <= min}
        aria-label="Decrease quantity"
      >
        <span aria-hidden="true">−</span>
      </button>
      
      <div 
        className="quantity-display" 
        aria-live="polite" 
        aria-atomic="true"
      >
        <span className="sr-only">Quantity</span>
        {quantity}
      </div>
      
      <button 
        type="button"
        className="quantity-button" 
        onClick={onIncrease}
        disabled={disabled || quantity >= max}
        aria-label="Increase quantity"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
