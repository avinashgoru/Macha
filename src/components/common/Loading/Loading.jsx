import React from 'react';
import './Loading.css';

export default function Loading({ message = "Loading content...", fullScreen = false }) {
  return (
    <div 
      className={`loading-container ${fullScreen ? 'loading-fullscreen' : ''}`} 
      role="status" 
      aria-live="polite"
    >
      <div className="loading-spinner" aria-hidden="true"></div>
      <span className="sr-only">{message}</span>
    </div>
  );
}
