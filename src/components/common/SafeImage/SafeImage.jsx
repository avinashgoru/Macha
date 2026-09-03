import React, { useState } from 'react';
import './SafeImage.css';

export default function SafeImage({ src, alt = "", className = "", ...props }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div 
        className={`safe-image-fallback ${className}`} 
        aria-label={alt || "Image unavailable"} 
        role="img"
      >
        <span className="sr-only">{alt || "Image unavailable"}</span>
        <div className="safe-image-placeholder">
          <svg className="safe-image-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1.5 2 2 4.18 1 9.48-1.1 5.3-6 8.52-9 8.52z"/>
          </svg>
          <span className="safe-image-text uppercase-tracking">Artisan Item</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
