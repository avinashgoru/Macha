import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import Button from '../../components/buttons/Button/Button';
import { formatCurrency } from '../../utils/formatCurrency';
import './Checkout.css';

export default function Checkout({ cart = [], onClearCart, onCreateOrder }) {
  const navigate = useNavigate();
  const formRef = useRef(null);
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    fulfillment: 'pickup',
    address: '',
    city: '',
    postalCode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  // If cart is empty and not confirmed, show EmptyState
  if (cart.length === 0 && !confirmation) {
    return (
      <div className="checkout-page empty-checkout-page">
        <SEO title="Checkout — MACHÁ" />
        <div className="container">
          <EmptyState 
            title="Your Order is Empty"
            message="You need items in your order before checking out."
            actionText="Return to Menu"
            onAction={() => navigate('/menu')}
          />
        </div>
      </div>
    );
  }

  const subtotal = confirmation ? confirmation.subtotal : cart.reduce((acc, item) => acc + item.totalPrice, 0);
  const total = subtotal; // No taxes/fees currently

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your phone number.';

    if (formData.fulfillment === 'delivery') {
      if (!formData.address.trim()) newErrors.address = 'Please enter your delivery address.';
      if (!formData.city.trim()) newErrors.city = 'Please enter your city.';
      if (!formData.postalCode.trim()) newErrors.postalCode = 'Please enter your postal code.';
    }

    setErrors(newErrors);
    
    // Focus first error
    if (Object.keys(newErrors).length > 0 && formRef.current) {
      const firstErrorField = formRef.current.querySelector('[aria-invalid="true"]');
      if (firstErrorField) firstErrorField.focus();
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate brief processing for UX polish
      setTimeout(() => {
        setIsSubmitting(false);
        const orderRef = `MACHA-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
        
        // Take a snapshot of the cart before clearing
        const orderSnapshot = {
          reference: orderRef,
          items: [...cart],
          subtotal,
          total,
          fulfillment: formData.fulfillment,
          createdAt: new Date().toISOString()
        };
        
        setConfirmation(orderSnapshot);
        
        if (onCreateOrder) {
          onCreateOrder(orderSnapshot);
        }
        
        // Clear global cart safely
        if (onClearCart) onClearCart();
        
        window.scrollTo(0, 0);
      }, 600);
    }
  };

  if (confirmation) {
    return (
      <div className="checkout-page confirmation-state">
        <SEO title={`Order Confirmed: ${confirmation.reference} — MACHÁ`} />
        <div className="container">
          <div className="confirmation-card">
            <div className="confirmation-icon" aria-hidden="true">✓</div>
            <h1 className="confirmation-title">Order Received</h1>
            <p className="confirmation-message text-muted">
              Thank you for your order. We've received your request and will begin preparing it shortly.
            </p>
            
            <div className="confirmation-details">
              <div className="detail-row">
                <span className="detail-label text-muted">Order Reference</span>
                <span className="detail-value">{confirmation.reference}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label text-muted">Fulfillment</span>
                <span className="detail-value capitalize">{confirmation.fulfillment}</span>
              </div>
              <div className="detail-row confirmation-total">
                <span className="detail-label text-muted">Total Paid</span>
                <span className="detail-value">{formatCurrency(confirmation.total)}</span>
              </div>
            </div>
            
            <div className="confirmation-actions" style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
              <Button to={`/orders/${confirmation.reference}`} variant="primary">
                View Order
              </Button>
              <Button to="/menu" variant="outline">
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <SEO 
        title="Checkout — MACHÁ"
        description="Complete your MACHÁ order securely."
      />
      <div className="container">
        <div className="checkout-layout">
          
          <div className="checkout-main">
            <div className="checkout-header">
              <h1 className="text-h2">Checkout</h1>
              <Link to="/order" className="back-link">Back to Order</Link>
            </div>
            
            <form 
              ref={formRef} 
              className="checkout-form" 
              onSubmit={handleSubmit}
              noValidate
            >
              <section className="form-section">
                <h2 className="form-section-title">Contact Information</h2>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    value={formData.name}
                    onChange={handleInputChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    autoComplete="name"
                  />
                  {errors.name && <div id="name-error" className="form-error">{errors.name}</div>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      value={formData.email}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      autoComplete="email"
                    />
                    {errors.email && <div id="email-error" className="form-error">{errors.email}</div>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      value={formData.phone}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      autoComplete="tel"
                    />
                    {errors.phone && <div id="phone-error" className="form-error">{errors.phone}</div>}
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h2 className="form-section-title">Fulfillment Method</h2>
                
                <div className="fulfillment-options" role="radiogroup" aria-labelledby="fulfillment-label">
                  <span id="fulfillment-label" className="sr-only">Choose fulfillment method</span>
                  <label className={`fulfillment-card ${formData.fulfillment === 'pickup' ? 'is-selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="fulfillment" 
                      value="pickup"
                      checked={formData.fulfillment === 'pickup'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="fulfillment-card-content">
                      <span className="fulfillment-card-title">Store Pickup</span>
                      <span className="text-muted text-sm">Ready in 10-15 minutes</span>
                    </div>
                  </label>
                  
                  <label className={`fulfillment-card ${formData.fulfillment === 'delivery' ? 'is-selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="fulfillment" 
                      value="delivery"
                      checked={formData.fulfillment === 'delivery'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="fulfillment-card-content">
                      <span className="fulfillment-card-title">Delivery</span>
                      <span className="text-muted text-sm">Delivered to your door</span>
                    </div>
                  </label>
                </div>
              </section>

              {formData.fulfillment === 'delivery' && (
                <section className="form-section">
                  <h2 className="form-section-title">Delivery Address</h2>
                  
                  <div className="form-group">
                    <label htmlFor="address">Address Line</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      value={formData.address}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.address}
                      aria-describedby={errors.address ? 'address-error' : undefined}
                      autoComplete="street-address"
                    />
                    {errors.address && <div id="address-error" className="form-error">{errors.address}</div>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                        value={formData.city}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.city}
                        aria-describedby={errors.city ? 'city-error' : undefined}
                        autoComplete="address-level2"
                      />
                      {errors.city && <div id="city-error" className="form-error">{errors.city}</div>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="postalCode">Postal Code</label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        className={`form-control ${errors.postalCode ? 'is-invalid' : ''}`}
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.postalCode}
                        aria-describedby={errors.postalCode ? 'postalCode-error' : undefined}
                        autoComplete="postal-code"
                      />
                      {errors.postalCode && <div id="postalCode-error" className="form-error">{errors.postalCode}</div>}
                    </div>
                  </div>
                </section>
              )}

              <div className="mobile-action-area">
                <Button 
                  type="submit" 
                  variant="primary"
                  style={{ width: '100%' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : `Place Order — ${formatCurrency(total)}`}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="checkout-sidebar">
            <div className="checkout-summary-card">
              <h2 className="checkout-summary-title">Order Summary</h2>
              
              <div className="checkout-summary-items" role="list">
                {cart.map(item => (
                  <div key={item.cartItemId} className="checkout-summary-item" role="listitem">
                    <div className="checkout-summary-item-header">
                      <span className="checkout-summary-item-title">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="checkout-summary-item-price">
                        {formatCurrency(item.totalPrice)}
                      </span>
                    </div>
                    {Object.keys(item.selectedOptions || {}).length > 0 && (
                      <div className="checkout-summary-item-options text-muted">
                        {Object.values(item.selectedOptions).map(v => <span key={v} className="capitalize">{v}</span>).reduce((prev, curr) => [prev, ', ', curr])}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="checkout-summary-divider"></div>
              
              <div className="checkout-summary-row text-muted">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              
              <div className="checkout-summary-row checkout-summary-total">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              
              <div className="desktop-action-area">
                <Button 
                  type="button" 
                  variant="primary"
                  style={{ width: '100%' }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
