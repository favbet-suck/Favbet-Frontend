import { useEffect, useRef } from 'react';

/**
 * Preservers previous value. Updates only on a value change. Returns valid values on *every* render.
 */
export const usePrevious = <T>(value: T) => {
  const prev1Ref = useRef<T | undefined>(undefined);
  const prev2Ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    prev1Ref.current = value;

    return () => {
      prev2Ref.current = value;
    };
  }, [value]);

  return value === prev1Ref.current ? prev2Ref.current : prev1Ref.current;
};
