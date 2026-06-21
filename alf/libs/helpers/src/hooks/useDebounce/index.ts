import { useEffect, useState } from 'react';

const useDebounce = <T>(value: T, delay: number) => {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, debounced]);

  return debounced;
};

export default useDebounce;
