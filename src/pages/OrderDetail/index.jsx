import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import Button from '../../components/buttons/Button/Button';
import SafeImage from '../../components/common/SafeImage/SafeImage';
import { formatCurrency } from '../../utils/formatCurrency';
import { productService } from '../../services/productService';
import './OrderDetail.css';

export default function OrderDetail({ orders = [], onReorder }) {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [isReordering, setIsReordering] = useState(false);

  const order = orders.find(o => o.reference === orderId);

  if (!order) {
    return (
      <div className="order-detail-page empty-detail-page">
        <SEO title="Order Not Found — MACHÁ" />
        <div className="container">
          <EmptyState 
            title="Order Not Found"
            message="We couldn't find an order with that reference number in your current session."
            actionText="View Order History"
            onAction={() => navigate('/orders')}
          />
        </div>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt);
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  }).format(orderDate);

  const handleReorderClick = () => {
    setIsReordering(true);

    // Resolve items against current catalog
    const validItems = [];
    
    order.items.forEach(item => {
      const catalogProduct = productService.getProductById(item.productId);
      
      // Only add if product exists and is available
      if (catalogProduct && catalogProduct.availability) {
        // We will preserve the configuration exactly as it was.
        // It's possible the specific milk/size option is no longer available,
        // but for this foundation we assume the product being available is sufficient.
        
        // Regenerate cartItemId to ensure it gets treated as a new entry if needed
        const optionEntries = Object.entries(item.selectedOptions || {}).sort(([a], [b]) => a.localeCompare(b));
        const optionHash = optionEntries.map(([k, v]) => `${k}:${v}`).join('-');
        const cartItemId = `${catalogProduct.id}${optionHash ? `-${optionHash}` : ''}`;
        
        validItems.push({
          ...item,
          cartItemId, // Updated cartItemId
          name: catalogProduct.name, // Use current name
          image: catalogProduct.image // Use current image
        });
      }
    });

    if (validItems.length > 0 && onReorder) {
      setTimeout(() => {
        onReorder(validItems);
        navigate('/order');
      }, 500); // Slight delay for UX
    } else {
      // If all items were invalid/unavailable
      alert("We're sorry, but the items in this order are currently unavailable.");
      setIsReordering(false);
    }
  };

  return (
    <div className="order-detail-page">
      <SEO 
        title={`Order ${order.reference} — MACHÁ`}
        description={`Details for order ${order.reference}`}
      />
      
      <div className="container">
        <nav className="order-detail-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/orders" className="breadcrumb-link">Orders</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current" aria-current="page">{order.reference}</span>
        </nav>

        <div className="order-detail-layout">
          
          <div className="order-detail-main">
            <header className="order-detail-header">
              <div className="order-detail-header-top">
                <h1 className="text-h2">Order {order.reference}</h1>
                <div className="order-status-badge">Order Placed</div>
              </div>
              <p className="order-detail-date text-muted">{formattedDate}</p>
            </header>

            <div className="order-items-list" role="list">
              {order.items.map((item, index) => (
                <div key={`${item.productId}-${index}`} className="order-item-card" role="listitem">
                  <div className="order-item-image-wrapper">
                    <SafeImage src={item.image} alt={item.name} className="order-item-image" />
                  </div>
                  <div className="order-item-info">
                    <div className="order-item-title-row">
                      <h3 className="order-item-name">{item.name}</h3>
                      <span className="order-item-price font-medium">{formatCurrency(item.totalPrice)}</span>
                    </div>
                    
                    <div className="order-item-meta text-muted">
                      <span className="order-item-quantity">Qty: {item.quantity}</span>
                      <span className="order-item-unit">({formatCurrency(item.unitPrice)} each)</span>
                    </div>

                    {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                      <div className="order-item-options text-muted text-sm mt-2">
                        {Object.entries(item.selectedOptions).map(([key, value]) => (
                          <div key={key} className="order-item-option">
                            <span className="capitalize">{key}:</span> <span className="capitalize">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-detail-sidebar">
            <div className="order-summary-card">
              <h2 className="order-summary-title">Summary</h2>
              
              <div className="order-summary-row text-muted">
                <span>Fulfillment</span>
                <span className="capitalize">{order.fulfillment}</span>
              </div>
              
              <div className="order-summary-divider"></div>
              
              <div className="order-summary-row text-muted">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              
              <div className="order-summary-row order-summary-total">
                <span>Total Paid</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
              
              <div className="order-action-area">
                <Button 
                  type="button" 
                  variant="primary" 
                  style={{ width: '100%' }}
                  onClick={handleReorderClick}
                  disabled={isReordering}
                >
                  {isReordering ? 'Reordering...' : 'Reorder Items'}
                </Button>
                <p className="reorder-helper text-muted text-sm text-center mt-3">
                  Items will be added to your cart for review.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
