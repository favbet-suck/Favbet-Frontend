import { useEffect } from 'react';

export const useDisableScrollRestore = (): void => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);
};
