import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/navigation/Header/Header';
import Footer from './components/footer/Footer/Footer';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';

// Critical route loaded immediately
import Home from './pages/Home';

// Lazy-loaded routes
const Menu = lazy(() => import('./pages/Menu'));
const About = lazy(() => import('./pages/About'));
const Locations = lazy(() => import('./pages/Locations'));
const Contact = lazy(() => import('./pages/Contact'));
const Order = lazy(() => import('./pages/Order'));

// Simple fallback for Suspense
const PageLoader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
    <p>Loading...</p>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <div className="app-wrapper">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />

        <main id="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/order" element={<Order />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
