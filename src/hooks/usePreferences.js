import { useState } from 'react';

export function usePreferences() {
  const [preferences, setPreferences] = useState({});

  const savePreferences = (options) => {
    if (options && Object.keys(options).length > 0) {
      setPreferences(prev => ({ ...prev, ...options }));
    }
  };

  return {
    preferences,
    savePreferences
  };
}
