import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/navigation/Header/Header';
import Footer from './components/footer/Footer/Footer';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import Loading from './components/common/Loading/Loading';
import { useCart } from './hooks/useCart';
import { useFavorites } from './hooks/useFavorites';
import { useOrders } from './hooks/useOrders';
import { usePreferences } from './hooks/usePreferences';

// Critical route loaded immediately
import Home from './pages/Home';

// Lazy-loaded routes
const Menu = lazy(() => import('./pages/Menu'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const About = lazy(() => import('./pages/About'));
const Locations = lazy(() => import('./pages/Locations'));
const Contact = lazy(() => import('./pages/Contact'));
const Order = lazy(() => import('./pages/Order'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderHistory = lazy(() => import('./pages/OrderHistory'));
const OrderDetail = lazy(() => import('./pages/OrderDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const { cart, cartCount, handleAddToCart: baseAddToCart, handleUpdateQuantity, handleRemoveItem, handleClearCart } = useCart();
  const { favorites, handleToggleFavorite } = useFavorites();
  const { orders, handleCreateOrder } = useOrders();
  const { preferences, savePreferences } = usePreferences();

  const handleAddToCart = (item) => {
    // Save valid preferences organically
    savePreferences(item.selectedOptions);
    baseAddToCart(item);
  };

  const handleReorder = (items) => {
    items.forEach(item => {
      baseAddToCart(item);
    });
  };

  return (
    <ErrorBoundary>
      <div className="app-wrapper">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header cartCount={cartCount} />

        <main id="main-content">
          <ErrorBoundary>
            <Suspense fallback={<Loading fullScreen={true} message="Loading page content..." />}>
              <Routes>
                <Route path="/" element={<Home favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
                <Route path="/menu" element={<Menu favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
                <Route path="/menu/:productId" element={<ProductDetail onAddToCart={handleAddToCart} favorites={favorites} onToggleFavorite={handleToggleFavorite} preferences={preferences} />} />
                <Route path="/about" element={<About />} />
                <Route path="/locations" element={<Locations />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/order" element={<Order cart={cart} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} />} />
                <Route path="/order/checkout" element={<Checkout cart={cart} onClearCart={handleClearCart} onCreateOrder={handleCreateOrder} />} />
                <Route path="/orders" element={<OrderHistory orders={orders} />} />
                <Route path="/orders/:orderId" element={<OrderDetail orders={orders} onReorder={handleReorder} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
