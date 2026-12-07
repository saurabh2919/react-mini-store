import { useEffect, useState } from 'react';

/**
 * Returns a debounced copy of `value` after `delay` milliseconds.
 * @param {*} value - Input value to debounce.
 * @param {number} [delay=350] - Delay in milliseconds.
 */
export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
