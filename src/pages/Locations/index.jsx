import React, { useEffect } from 'react';
import SEO from '../../components/common/SEO/SEO';
import Button from '../../components/buttons/Button/Button';
import SafeImage from '../../components/common/SafeImage/SafeImage';
import { locations } from '../../data/locations';
import heroMatcha from '../../assets/images/hero/hero-matcha.jpg';
import './Locations.css';

// SVG Icons for clean data presentation
const MapPinIcon = () => (
  <svg className="location-detail-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const ClockIcon = () => (
  <svg className="location-detail-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export default function Locations() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="locations-page">
      <SEO 
        title="MACHÁ — Locations"
        description="Find a MACHÁ space near you. Experience the serene atmosphere and our meticulously crafted ceremonial grade matcha."
      />

      {/* SECTION 1: LOCATIONS HERO */}
      <section className="locations-hero" aria-label="Locations">
        <div className="container">
          <span className="uppercase-tracking text-muted">Visit Us</span>
          <h1 className="text-display-1 locations-hero-title">
            Find your moment<br/>at MACHÁ.
          </h1>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.125rem' }}>
            Spaces designed for quiet contemplation, connection, and the pure enjoyment of exceptional tea.
          </p>
        </div>
      </section>

      {/* SECTION 2 & 3: FIND YOUR MACHA & CARDS */}
      <section className="locations-grid-section" aria-label="Available Locations">
        <div className="container">
          <div className="locations-grid">
            {locations.length > 0 ? (
              locations.map(location => (
                <article key={location.id} className="location-card">
                  <div className="location-header">
                    <div>
                      <h2 className="text-h3 location-name">{location.name}</h2>
                      <div className="location-neighborhood uppercase-tracking" style={{ fontSize: '0.75rem' }}>
                        {location.neighborhood}
                      </div>
                    </div>
                    {location.status && (
                      <span className="location-badge">{location.status}</span>
                    )}
                  </div>

                  <div className="location-details">
                    <div className="location-detail-row">
                      <MapPinIcon />
                      <span>{location.address || 'Address to be announced'}</span>
                    </div>
                    <div className="location-detail-row">
                      <ClockIcon />
                      <span>{location.hours || 'Hours to be announced'}</span>
                    </div>
                  </div>

                  <p className="location-description text-muted">
                    {location.description}
                  </p>

                  <div className="location-actions">
                    <Button 
                      href={location.directionsUrl || '#'} 
                      variant="secondary" 
                      disabled={!location.directionsUrl}
                      style={{ width: '100%' }}
                    >
                      {location.directionsUrl ? 'Get Directions' : 'Directions Unavailable'}
                    </Button>
                  </div>
                </article>
              ))
            ) : (
              <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: 'var(--space-8) 0' }}>
                <p className="text-h3 text-muted">Our physical spaces are currently in development.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED LOCATION */}
      <section className="featured-location" aria-label="Our Architecture">
        <div className="container">
          <div className="featured-layout">
            <div className="featured-visual">
              <SafeImage 
                src={heroMatcha} 
                alt="Minimalist architectural details of a MACHÁ space" 
                className="featured-image"
                loading="lazy"
              />
            </div>
            <div className="featured-content">
              <span className="uppercase-tracking text-muted" style={{ display: 'block', marginBottom: 'var(--space-4)' }}>Sanctuary Design</span>
              <h2 className="text-display-2" style={{ color: 'var(--color-primary-dark)', marginBottom: 'var(--space-4)' }}>
                Organic forms,<br/>natural light.
              </h2>
              <p className="text-muted" style={{ marginBottom: 'var(--space-4)', lineHeight: '1.6' }}>
                Every MACHÁ space is designed in harmony with its surroundings. We utilize natural materials—stone, raw wood, and textured plaster—to create an environment that encourages pause.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>
                Our upcoming flagship will embody this philosophy perfectly, providing a refuge from the noise of the city where the preparation of matcha takes center stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6: VISIT INFORMATION & CTA */}
      <section className="visit-information" aria-label="Order Online">
        <div className="container">
          <div className="visit-info-box">
            <h2 className="visit-info-text">
              While our physical spaces are being built, our full menu is available online.
            </h2>
            <p className="text-muted" style={{ marginBottom: 'var(--space-2)' }}>
              Experience ceremonial grade matcha delivered directly to your door, or order ahead for future pickup locations.
            </p>
            <div className="cta-group">
              <Button to="/menu" variant="primary">
                Explore the Menu
              </Button>
              <Button to="/order" variant="secondary">
                Start an Order
              </Button>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
