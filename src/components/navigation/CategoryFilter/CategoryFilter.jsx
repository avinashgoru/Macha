import React from 'react';
import './CategoryFilter.css';

export default function CategoryFilter({ 
  categories, 
  activeCategory, 
  onSelectCategory 
}) {
  return (
    <nav className="category-filter" aria-label="Menu categories">
      <ul className="category-list">
        {categories.map((category) => (
          <li key={category} className="category-item">
            <button
              className={`category-button ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(category)}
              aria-current={activeCategory === category ? 'true' : undefined}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
