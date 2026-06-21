import { useEffect, useState } from 'react';

export function useQueryParamsObserver() {
  const [params, setParams] = useState(
    () => new URLSearchParams(window.location.search)
  );

  useEffect(() => {
    let previousSearch = window.location.search;

    const updateParams = () => {
      const currentSearch = window.location.search;
      if (currentSearch !== previousSearch) {
        previousSearch = currentSearch;
        setParams(new URLSearchParams(currentSearch));
      }
    };

    const wrapHistoryMethod = (methodName: 'pushState' | 'replaceState') => {
      const original = window.history[methodName];
      window.history[methodName] = function wrappedHistoryMethod(...args) {
        const result = original.apply(window.history, args);
        updateParams();
        return result;
      };
    };

    wrapHistoryMethod('pushState');
    wrapHistoryMethod('replaceState');

    window.addEventListener('popstate', updateParams);

    return () => {
      window.removeEventListener('popstate', updateParams);
    };
  }, []);

  return params;
}
