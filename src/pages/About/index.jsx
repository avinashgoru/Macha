import React, { useEffect } from 'react';
import SEO from '../../components/common/SEO/SEO';
import Button from '../../components/buttons/Button/Button';
import SafeImage from '../../components/common/SafeImage/SafeImage';
import heroMatcha from '../../assets/images/hero/hero-matcha.jpg';
import './About.css';

export default function About() {
  // Ensure page always mounts at top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <SEO 
        title="MACHÁ — Our Story & Philosophy"
        description="Learn about our philosophy, our direct-trade relationships with multi-generational family farms in Uji, Kyoto, and our dedication to the art of matcha."
      />

      {/* SECTION 1: ABOUT HERO */}
      <section className="about-hero" aria-label="About MACHÁ">
        <div className="container">
          <span className="uppercase-tracking text-muted">The MACHÁ Philosophy</span>
          <h1 className="text-display-1 about-hero-title">
            Our matcha,<br/>thoughtfully made.
          </h1>
        </div>
      </section>

      {/* SECTION 2: OUR PHILOSOPHY */}
      <section className="about-philosophy" aria-label="Our Philosophy">
        <div className="container">
          <p className="about-philosophy-text">
            We believe that true luxury lies in simplicity, intentionality, and an unwavering respect for the ingredient. Our spaces and our tea are designed to offer a moment of calm in a chaotic world.
          </p>
        </div>
      </section>

      {/* SECTION 3: WHAT MAKES MACHA DIFFERENT */}
      <section className="about-differentiators" aria-label="What Makes MACHÁ Different">
        <div className="container">
          <h2 className="text-h2 text-center" style={{ marginBottom: 'var(--space-2)' }}>The Pursuit of Perfection</h2>
          <p className="text-muted text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            We do not compromise on quality. Every bowl we serve is the result of centuries of Japanese craftsmanship combined with modern, exacting standards.
          </p>
          
          <div className="differentiators-grid">
            <article className="differentiator-card">
              <span className="diff-number uppercase-tracking">01</span>
              <div>
                <h3 className="text-h3 diff-title">Shade Grown</h3>
                <p className="text-muted">
                  For 20 to 30 days before harvest, our tea leaves are carefully shaded from direct sunlight. This traditional technique suppresses photosynthesis, drastically increasing the chlorophyll and L-theanine content for a vivid green color and a deeply savory umami flavor profile.
                </p>
              </div>
            </article>
            <article className="differentiator-card">
              <span className="diff-number uppercase-tracking">02</span>
              <div>
                <h3 className="text-h3 diff-title">Stone Ground</h3>
                <p className="text-muted">
                  True ceremonial matcha cannot be rushed. Our tencha leaves are slowly ground using traditional granite stone mills. It takes one hour to produce just 40 grams of powder. This gentle process ensures the delicate nutrients and natural aromas are perfectly preserved.
                </p>
              </div>
            </article>
            <article className="differentiator-card">
              <span className="diff-number uppercase-tracking">03</span>
              <div>
                <h3 className="text-h3 diff-title">Direct Trade</h3>
                <p className="text-muted">
                  We bypass brokers and source directly from multi-generational family farms in Uji, Kyoto. This direct relationship guarantees ethical compensation for the farmers, absolute traceability, and access to the highest possible grade of first-harvest leaves.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: EDITORIAL STORY */}
      <section className="about-story" aria-label="Our Heritage">
        <div className="container">
          <div className="story-layout">
            <div className="story-content">
              <span className="uppercase-tracking text-muted" style={{ display: 'block', marginBottom: 'var(--space-4)' }}>Heritage & Craft</span>
              <h2 className="text-display-2" style={{ color: 'var(--color-primary-dark)', marginBottom: 'var(--space-4)' }}>
                A modern interpretation of a timeless ritual.
              </h2>
              <p className="text-muted" style={{ marginBottom: 'var(--space-4)', lineHeight: '1.6' }}>
                Matcha is more than a beverage; it is an experience rooted in mindfulness. At MACHÁ, we honor this heritage by stripping away the unnecessary and focusing entirely on the purity of the tea.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>
                Our cafés are designed as sanctuaries—minimalist, organic spaces where the art of preparation is celebrated. Whether you enjoy a pure Ceremonial Usucha or a modern Yuzu Matcha Tonic, every drink is whisked to order with absolute precision.
              </p>
            </div>
            <div className="story-visual">
              <SafeImage 
                src={heroMatcha} 
                alt="A premium iced matcha latte in our minimalist café" 
                className="story-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 & 7: QUALITY PROMISE & FINAL CTA */}
      <section className="about-promise" aria-label="Our Quality Promise">
        <div className="container">
          <div className="promise-text">
            Experience the purest grade of matcha, crafted without compromise.
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button to="/menu" variant="primary">
              Explore the Menu
            </Button>
            <Button to="/order" variant="secondary">
              Order Now
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
