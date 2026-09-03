import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import OrderItem from '../../components/cards/OrderItem/OrderItem';
import Button from '../../components/buttons/Button/Button';
import { formatCurrency } from '../../utils/formatCurrency';
import './Order.css';

export default function Order({ cart = [], onUpdateQuantity, onRemoveItem }) {
  const navigate = useNavigate();
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (cart.length === 0) {
    return (
      <div className="order-page empty-order-page">
        <SEO title="Your Order — MACHÁ" />
        <div className="container">
          <EmptyState 
            title="Your Order is Empty"
            message="Looks like you haven't added anything to your order yet."
            actionText="Explore the Menu"
            onAction={() => navigate('/menu')}
          />
        </div>
      </div>
    );
  }

  const subtotal = cart.reduce((acc, item) => acc + item.totalPrice, 0);
  // Future architecture allows taxes, fees here. Currently, Total = Subtotal
  const total = subtotal;

  return (
    <div className="order-page">
      <SEO 
        title="Review Your Order — MACHÁ"
        description="Review your MACHÁ order and proceed to checkout."
      />
      <div className="container">
        <div className="order-layout">
          <div className="order-main">
            <div className="order-header">
              <h1 className="text-h2">Your Order</h1>
              <span className="order-count text-muted">
                {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>
            
            <div className="order-items-list" role="list">
              {cart.map(item => (
                <div role="listitem" key={item.cartItemId}>
                  <OrderItem 
                    item={item} 
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemoveItem}
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="order-sidebar">
            <div className="order-summary-card">
              <h2 className="order-summary-title">Order Summary</h2>
              
              <div className="order-summary-row text-muted">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              
              <div className="order-summary-divider"></div>
              
              <div className="order-summary-row order-summary-total">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              
              <div className="order-summary-actions">
                <Button 
                  to="/order/checkout"
                  variant="primary" 
                  style={{ width: '100%' }}
                >
                  Continue to Checkout
                </Button>
                <Button 
                  to="/menu" 
                  variant="outline" 
                  style={{ width: '100%' }}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
