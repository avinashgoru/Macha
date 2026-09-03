import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from '../Logo/Logo';
import NavigationLinks from '../NavigationLinks/NavigationLinks';
import Button from '../../buttons/Button/Button';
import './Header.css';

export default function Header({ cartCount = 0 }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (location.pathname !== prevPathname) {
    setIsMobileMenuOpen(false);
    setPrevPathname(location.pathname);
  }

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <header className="header-wrapper">
      <div className="container header-container flex justify-between items-center">
        <div className="header-logo-section">
          <Logo />
        </div>
        
        <button 
          className="mobile-menu-toggle" 
          aria-expanded={isMobileMenuOpen} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          aria-label="Toggle navigation"
          aria-controls="primary-navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className={`desktop-menu-container ${isMobileMenuOpen ? 'is-open' : ''}`}>
          <nav id="primary-navigation" className="header-nav-section" aria-label="Main Navigation">
            <NavigationLinks />
          </nav>
          
          <div className="header-cta-section flex justify-center items-center">
            <Button to="/order" variant="primary">
              {cartCount > 0 ? `Order Now (${cartCount})` : 'Order Now'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
