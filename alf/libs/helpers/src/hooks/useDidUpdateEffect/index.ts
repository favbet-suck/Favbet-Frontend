import { DependencyList, EffectCallback, useEffect, useRef } from 'react';

export const useDidUpdateEffect = (
  effect: EffectCallback,
  dependencies: DependencyList
) => {
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    // we want to omit "effect" here, otherwise "useEffect" would be called each tick
    effect();
  }, dependencies); // eslint-disable-line react-hooks/exhaustive-deps
};
