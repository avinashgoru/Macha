import { useState } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  const handleToggleFavorite = (productId) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  return {
    favorites,
    handleToggleFavorite
  };
}
