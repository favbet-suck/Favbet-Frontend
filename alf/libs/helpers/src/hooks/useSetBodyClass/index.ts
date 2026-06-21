import { useCallback, useRef } from 'react';

const useSetBodyClass = () => {
  const bodyRef = useRef(document.body);

  const setBodyClass = useCallback((className: string) => {
    if (bodyRef.current) {
      bodyRef.current.classList.add(className);
    }
  }, []);

  const removeBodyClass = useCallback((className: string) => {
    if (bodyRef.current) {
      bodyRef.current.classList.remove(className);
    }
  }, []);

  const isClassExist = useCallback((className: string) => {
    return bodyRef.current
      ? bodyRef.current.classList.contains(className)
      : false;
  }, []);

  return {
    setBodyClass,
    removeBodyClass,
    isClassExist
  };
};

export default useSetBodyClass;
