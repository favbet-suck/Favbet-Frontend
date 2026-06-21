import { useEffect } from 'react';
import { useLogOptimove } from '@namespace/analytics';

declare global {
  interface Window {
    logOptimove?: ReturnType<typeof useLogOptimove>;
  }
}

export const useLogWindowOptimove = (): void => {
  const logOptimove = useLogOptimove();

  useEffect(() => {
    window.logOptimove = logOptimove;
  }, [logOptimove]);
};
