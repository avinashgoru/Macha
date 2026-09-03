import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { formatCurrency } from '../../utils/formatCurrency';
import './OrderHistory.css';

export default function OrderHistory({ orders = [] }) {
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="order-history-page empty-history-page">
        <SEO title="Order History — MACHÁ" />
        <div className="container">
          <EmptyState 
            title="No orders yet"
            message="Looks like you haven't placed any orders yet. Discover our curated selection of matcha and teas."
            actionText="Browse Menu"
            onAction={() => navigate('/menu')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-page">
      <SEO 
        title="Order History — MACHÁ"
        description="View your recent MACHÁ orders."
      />
      <div className="container">
        <div className="order-history-layout">
          <header className="order-history-header">
            <h1 className="text-h2">Order History</h1>
            <p className="text-muted">Review your recent orders and reorder your favorites.</p>
          </header>

          <div className="order-list" role="list">
            {orders.map((order) => {
              const orderDate = new Date(order.createdAt);
              const formattedDate = new Intl.DateTimeFormat('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              }).format(orderDate);

              const itemCount = order.items.reduce((acc, item) => acc + item.quantity, 0);

              return (
                <article key={order.reference} className="order-card" role="listitem">
                  <div className="order-card-header">
                    <div className="order-card-meta">
                      <span className="order-reference">{order.reference}</span>
                      <span className="order-date">{formattedDate}</span>
                    </div>
                    <div className="order-status-badge">
                      Order Placed
                    </div>
                  </div>
                  
                  <div className="order-card-body">
                    <div className="order-card-summary">
                      <div className="order-summary-detail">
                        <span className="detail-label text-muted">Fulfillment</span>
                        <span className="detail-value capitalize">{order.fulfillment}</span>
                      </div>
                      <div className="order-summary-detail">
                        <span className="detail-label text-muted">Items</span>
                        <span className="detail-value">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
                      </div>
                      <div className="order-summary-detail">
                        <span className="detail-label text-muted">Total</span>
                        <span className="detail-value font-medium">{formatCurrency(order.total)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="order-card-footer">
                    <Link to={`/orders/${order.reference}`} className="order-details-link">
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
