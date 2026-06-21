import { useMemo, useRef } from 'react';
import { equals } from 'ramda';

export const useShallowMemo = <T>(value: T) => {
  const ref = useRef(value);

  return useMemo(() => {
    if (!equals(value, ref.current)) {
      ref.current = value;
    }

    return ref.current;
  }, [value]);
};
