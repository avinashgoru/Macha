import React from 'react';
import './Information.css';

const trustItems = [
  {
    title: "Shade Grown",
    description: "Our tea leaves are grown in the shade for 20-30 days before harvest to increase chlorophyll and L-theanine, resulting in a rich, vibrant green and umami flavor."
  },
  {
    title: "Stone Ground",
    description: "We use traditional granite stone mills to slowly grind the tencha leaves into an ultra-fine powder, preserving the delicate nutrients and natural aroma."
  },
  {
    title: "Direct Trade",
    description: "Sourced directly from multi-generational family farms in Uji, Kyoto. We ensure ethical practices, absolute transparency, and the highest possible quality."
  }
];

export default function Information() {
  return (
    <section className="info-section" aria-label="Our Craftsmanship">
      <div className="container info-container">
        
        <div className="info-header">
          <h2 className="info-title">The Art of Matcha</h2>
          <div className="info-divider"></div>
        </div>

        <div className="info-grid">
          {trustItems.map((item, index) => (
            <article key={index} className="info-card">
              <h3 className="info-card-title">{item.title}</h3>
              <p className="info-card-description text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
