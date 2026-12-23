import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved
      ? JSON.parse(saved)
      : initialValue;
  });

  useEffect(() => {
    const text = JSON.stringify(value);
    localStorage.setItem(key, text);
  }, [key, value]);

  return [value, setValue];
}
