import React from 'react';
import './BrandBanner.css';

export default function BrandBanner() {
  return (
    <section className="brand-banner-section" aria-label="MACHÁ Brand Statement">
      <div className="container brand-banner-container">
        
        <div className="brand-banner-content">
          <p className="brand-banner-eyebrow">The Philosophy</p>
          <h2 className="brand-banner-statement">
            RELAX. <span className="italic">SIP.</span> ENJOY.
          </h2>
          <p className="brand-banner-description">
            We believe in the quiet power of a single cup. Every leaf is shade-grown, stone-ground, and prepared to honor centuries of Japanese tradition—bringing a moment of absolute calm to your modern life.
          </p>
        </div>

      </div>
    </section>
  );
}
