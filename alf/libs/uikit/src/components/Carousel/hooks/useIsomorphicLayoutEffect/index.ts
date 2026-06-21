import { useEffect, useLayoutEffect } from 'react';

const useIsomorphicLayoutEffect: typeof useEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default useIsomorphicLayoutEffect;
