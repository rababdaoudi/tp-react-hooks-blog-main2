import { useState, useEffect } from 'react';

const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Khli l'timer bach ytla3 l'valeur mora delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // N7i l'timer ila value tbeddlet 9bel ma ykml delay
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;