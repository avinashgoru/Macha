import React, { Suspense, lazy, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/navigation/Header/Header';
import Footer from './components/footer/Footer/Footer';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import Loading from './components/common/Loading/Loading';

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

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(i => i.cartItemId === item.cartItemId);
      if (existingItemIndex >= 0) {
        // Increase quantity of existing item
        const updatedCart = [...prevCart];
        const existingItem = updatedCart[existingItemIndex];
        updatedCart[existingItemIndex] = {
          ...existingItem,
          quantity: existingItem.quantity + item.quantity,
          totalPrice: existingItem.totalPrice + item.totalPrice
        };
        return updatedCart;
      }
      return [...prevCart, item];
    });
  };

  const handleUpdateQuantity = (cartItemId, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.cartItemId === cartItemId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return {
            ...item,
            quantity: newQuantity,
            totalPrice: item.unitPrice * newQuantity
          };
        }
        return item;
      });
    });
  };

  const handleRemoveItem = (cartItemId) => {
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ErrorBoundary>
      <div className="app-wrapper">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header cartCount={cartCount} />

        <main id="main-content">
          <ErrorBoundary>
            <Suspense fallback={<Loading fullScreen={true} message="Loading page content..." />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/menu/:productId" element={<ProductDetail onAddToCart={handleAddToCart} />} />
                <Route path="/about" element={<About />} />
                <Route path="/locations" element={<Locations />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/order" element={<Order cart={cart} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} />} />
                <Route path="/order/checkout" element={<Checkout cart={cart} onClearCart={handleClearCart} />} />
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
