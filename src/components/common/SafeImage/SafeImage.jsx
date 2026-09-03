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
