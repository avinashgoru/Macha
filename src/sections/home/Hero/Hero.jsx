import React from 'react';
import Button from '../../../components/buttons/Button/Button';
import SafeImage from '../../../components/common/SafeImage/SafeImage';
import './Hero.css';
import heroImage from '../../../assets/images/hero/hero-matcha.jpg';

export default function Hero() {
  return (
    <section className="hero-section" aria-label="Welcome to MACHÁ">
      <div className="container hero-container">
        
        <div className="hero-content">
          <div className="hero-eyebrow uppercase-tracking">
            Artisanal & Organic
          </div>
          <h1 className="hero-title">
            The pure essence<br/>
            of <span className="text-primary italic">matcha.</span>
          </h1>
          <p className="hero-description text-muted">
            Experience the finest ceremonial grade matcha, sourced directly from Uji, Japan. 
            Crafted with intention, served with elegance.
          </p>
          <div className="hero-actions">
            <Button to="/menu" variant="primary">
              Explore Menu
            </Button>
            <Button to="/about" variant="secondary">
              Our Story
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <SafeImage 
              src={heroImage} 
              alt="Premium iced matcha latte in a beautifully lit minimalist cafe" 
              className="hero-image"
              loading="eager"
            />
            <div className="hero-badge">
              <span className="badge-text">100% Ceremonial Grade</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
