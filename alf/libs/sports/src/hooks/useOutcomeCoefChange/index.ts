import { useEffect, useState } from 'react';
import { usePrevious } from '@namespace/helpers';

export const useOutcomeCoefChange = (
  coef: string | number,
  timeout: number = 3000
) => {
  const prevCoef = usePrevious(coef);
  const [move, setMove] = useState<string | null>(null);

  useEffect(() => {
    let timeoutId!: ReturnType<typeof setTimeout>;

    if (prevCoef && prevCoef !== coef) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      const diff = Number(coef) - Number(prevCoef);
      setMove(diff > 0 ? 'up' : 'down');
      timeoutId = setTimeout(() => setMove(null), timeout);
    }

    return () => clearTimeout(timeoutId);
  }, [coef, timeout]);

  return move;
};
